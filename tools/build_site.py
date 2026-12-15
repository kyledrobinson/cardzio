"""Builds site/index.html: the tracker running in the browser on sample data (no Google Sheet).
Run: python3 tools/build_site.py"""
import re,os
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
O=HERE+'../tracker/'; OUT=HERE+'../site/'
os.makedirs(OUT,exist_ok=True)
def rep(h,a,b,n=1):
    assert h.count(a)==n,(a[:60],h.count(a)); return h.replace(a,b)
code=open(O+'Code.gs').read(); seed=open(O+'Seed.gs').read(); chk=open(O+'Checklists.gs').read()
mock=open(HERE+'mock.js').read()
# public copy: no order numbers, neutral wording
seed=seed.replace("Kyle\\'s notes","Collector notes")
seed=re.sub(r"// Kyle's eBay\.ca sold-listing check, .*\n","",seed)
seed=seed.replace("// Cards Kyle has told me he owns that are not in any logged pack.","// Owned singles that are not in any logged pack.")
assert '3575' not in seed
h=open(O+'Index.html').read()
h=rep(h,'<!doctype html>','<!DOCTYPE html>'); h=rep(h,'<base target="_top">\n','')
fav="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230b0d12'/%3E%3Crect x='18' y='10' width='28' height='40' rx='5' fill='%23f2b83b' transform='rotate(-10 32 30)'/%3E%3Crect x='22' y='14' width='28' height='40' rx='5' fill='%23ff7a59' transform='rotate(8 36 34)'/%3E%3C/svg%3E"
h=rep(h,'<meta charset="utf-8">','''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cardzio — card collection tracker | Kyle Robinson</title>
<meta name="description" content="Cardzio is a trading card collection tracker: set checklists with card art, pack logging, purchases, live market prices and grading maths. Interactive demo by Kyle Robinson.">
<meta property="og:title" content="Cardzio — card collection tracker">
<meta property="og:description" content="Set checklists with card art, pack logging, live market prices and grading maths. Interactive demo.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://cardzio.kyledrobinson.com/">
<link rel="canonical" href="https://cardzio.kyledrobinson.com/">
<link rel="icon" href="'''+fav+'''">''')
h=rep(h,'<header><h1>CARD<span>ZIO</span></h1><div id="status">Loading…</div></header>',
 '<header><h1>CARD<span>ZIO</span></h1><span class="tag" style="margin:0">Demo</span><div id="status">Loading…</div><a href="#" data-demo="about" class="hl">About</a><a href="#" data-demo="reset" class="hl">Reset</a></header>')
h=rep(h,"#status{margin-left:auto;font-size:13px;color:var(--mute)}","#status{margin-left:auto;font-size:13px;color:var(--mute)}\n.hl{font-size:13px;font-weight:700;text-decoration:none;padding:8px 4px}\n@media(max-width:420px){#status{display:none}.hl:first-of-type{margin-left:auto}}\nfooter{max-width:980px;margin:0 auto;padding:0 16px 110px;color:var(--mute);font-size:12px;text-align:center;line-height:1.6}\nmain{padding-bottom:24px!important}")
h=rep(h,"'Saved to Sheet'","'Saved in this browser'")
h=rep(h,"""<a href="' + esc(S.sheetUrl) + '" target="_blank">Open the Google Sheet</a> · <a href="#" data-act="settings">Settings</a>""","""<a href="#" data-demo="about">About this project</a> · <a href="#" data-act="settings">Settings</a>""")
about='''<template id="about-tpl"><h3>About Cardzio</h3>
<p>Cardzio is a collection tracker for trading cards: Pokémon and hockey so far. It was designed and built by <a href="https://kyledrobinson.com" target="_blank" rel="noopener">Kyle Robinson</a> to answer four questions about a growing pile of cards: what do I own, what am I missing, what is it worth, and what did each pack give me.</p>
<p><b>What it does</b></p>
<ul style="padding-left:18px;margin:6px 0 12px;line-height:1.6">
<li>Binder view of every set, with card art and regular and foil counts on one card</li>
<li>Pack log that adds pulls to inventory, with doubles counted</li>
<li>Purchases with cost per pack and what is still sealed</li>
<li>Live market prices for Pokémon cards, and a price-check queue for everything else</li>
<li>Grading maths: raw value against graded value, after fees</li>
</ul>
<p><b>How it is built</b></p>
<p>Plain HTML, CSS and JavaScript, no framework. The working version stores its data in a Google Sheet through Apps Script. This public demo runs the same code in your browser on a sample collection, and keeps your changes in this browser only. Use Reset to start over.</p>
<p class="sub">Card data, images and prices come from TCGdex and TCGplayer. Hockey checklist from published Upper Deck checklists. Pokémon and Upper Deck card images and names belong to their owners; this is an independent project with no affiliation.</p>
<div class="actions"><span class="sp"></span><button class="btn pri" data-act="close">Close</button></div></template>
<footer>Cardzio demo by <a href="https://kyledrobinson.com">Kyle Robinson</a>. Sample data, saved in your browser only.<br>Card data and images via TCGdex. Not affiliated with The Pokémon Company or Upper Deck.</footer>
'''
h=rep(h,'<nav id="nav">',about+'<nav id="nav">')
import hashlib
# Saved demo data is tied to the starting collection: a new seed gives visitors the new collection, not their old copy.
shim=open(HERE+'site_shim.js').read().replace("'cardzio-demo-v1'","'cardzio-demo-"+hashlib.md5((seed+chk+code).encode()).hexdigest()[:8]+"'")
inj='<script>\n'+mock+code+chk+seed+shim+'</script>\n'
h=h.replace('<script>',inj+'<script>',1)
open(OUT+'index.html','w').write(h); print(len(h))
