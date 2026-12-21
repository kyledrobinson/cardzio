"""Publish the committed static demo through the Namecheap hosting MCP."""
import base64
import hashlib
import json
import os
from pathlib import Path
import time
import urllib.error
import urllib.request

SERVER = "https://business53.web-hosting.com/mcp"
DOMAIN = "cardzio.kyledrobinson.com"
STAGE = "cardzio-ci-" + os.environ["GITHUB_RUN_ID"] + "-" + os.environ.get("GITHUB_RUN_ATTEMPT", "1")
token = os.environ["NAMECHEAP_MCP_TOKEN"]
session = None
sequence = 0


def rpc(method, params=None, notification=False):
    global session, sequence
    sequence += 1
    payload = {"jsonrpc": "2.0", "method": method}
    if not notification:
        payload["id"] = sequence
    if params is not None:
        payload["params"] = params
    headers = {"Authorization": "Bearer " + token, "Content-Type": "application/json", "Accept": "application/json, text/event-stream"}
    if session:
        headers["Mcp-Session-Id"] = session
    request = urllib.request.Request(SERVER, data=json.dumps(payload).encode(), headers=headers, method="POST")
    with urllib.request.urlopen(request, timeout=90) as response:
        session = response.headers.get("Mcp-Session-Id", session)
        raw = response.read().decode()
        if not raw:
            return {}
        if "text/event-stream" in response.headers.get("Content-Type", ""):
            raw = next(line[5:].strip() for line in raw.splitlines() if line.startswith("data:"))
        result = json.loads(raw)
    if "error" in result or result.get("result", {}).get("isError"):
        raise RuntimeError("Hosting MCP request failed: " + json.dumps(result.get("error") or result.get("result"))[:1000])
    return result.get("result", {}).get("structuredContent", {})


def call(name, arguments):
    return rpc("tools/call", {"name": name, "arguments": arguments})


def run(program, args):
    result = call("exec_run", {"root": "home", "executable": program, "args": args, "max_runtime": "120s"})
    if result.get("exit_code") != 0:
        raise RuntimeError("Remote command failed: " + result.get("stderr", ""))
    return result


artifact = Path("site/index.html").read_bytes()
if b"Cardzio" not in artifact or len(artifact) < 10000:
    raise RuntimeError("The committed Cardzio site is missing or invalid")
digest = hashlib.sha256(artifact).hexdigest()
# The hosting server sometimes refuses a runner's first connection (403).
# Opening the session changes nothing on the server, so it is safe to retry.
for attempt in range(5):
    try:
        rpc("initialize", {"protocolVersion": "2025-03-26", "capabilities": {}, "clientInfo": {"name": "cardzio-github-deploy", "version": "1"}})
        break
    except urllib.error.HTTPError as error:
        if error.code not in (403, 429, 500, 502, 503, 504) or attempt == 4:
            raise
        wait = 15 * (attempt + 1)
        print(f"Hosting server answered {error.code}; retrying in {wait}s")
        time.sleep(wait)
rpc("notifications/initialized", notification=True)
snapshot = call("git_snapshot", {"domain": DOMAIN, "message": "Before Cardzio deployment " + os.environ["GITHUB_SHA"][:12]})
print("Previous site snapshot:", snapshot.get("ref", "unknown"))
call("fs_mkdir", {"root": "home", "path": STAGE})
for i, offset in enumerate(range(0, len(artifact), 120000)):
    part = base64.b64encode(artifact[offset:offset + 120000]).decode()
    call("fs_write", {"root": "home", "path": f"{STAGE}/part-{i:04}.b64", "content": part})
php = "$p=$argv[1];$out=fopen($p.'/index.html','wb');$files=glob($p.'/part-*.b64');sort($files);foreach($files as $f){$d=base64_decode(file_get_contents($f),true);if($d===false)exit(2);fwrite($out,$d);}fclose($out);if(hash_file('sha256',$p.'/index.html')!==$argv[2])exit(3);"
run("php", ["-r", php, STAGE, digest])
run("cp", [STAGE + "/index.html", DOMAIN + "/.cardzio-next.html"])
run("php", ["-r", "if(!rename($argv[1],$argv[2]))exit(1);", DOMAIN + "/.cardzio-next.html", DOMAIN + "/index.html"])
run("php", ["-r", "if(hash_file('sha256',$argv[1])!==$argv[2])exit(1);", DOMAIN + "/index.html", digest])
for attempt in range(6):
    request = urllib.request.Request("https://" + DOMAIN + "/", headers={"User-Agent": "Cardzio-Deploy/1.0", "Cache-Control": "no-cache"})
    with urllib.request.urlopen(request, timeout=30) as response:
        body = response.read()
        if response.status == 200 and b"Cardzio" in body and b"Hunt" in body:
            break
    time.sleep(5)
else:
    raise RuntimeError("Live site did not match the deployed artifact")
print("Verified Cardzio at https://" + DOMAIN + "/, SHA-256 " + digest)
call("fs_rmdir", {"root": "home", "path": STAGE, "recursive": True})
