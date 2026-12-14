var __sheets={};
function __rng(d,r,c,nr,nc){var o={getValues:function(){var out=[];for(var i=0;i<nr;i++){var row=[];for(var j=0;j<nc;j++){var v=(d[r-1+i]||[])[c-1+j];row.push(v===undefined?'':v);}out.push(row);}return out;},
setValues:function(v){for(var i=0;i<nr;i++){d[r-1+i]=d[r-1+i]||[];for(var j=0;j<nc;j++)d[r-1+i][c-1+j]=v[i][j];}return o;},
clearContent:function(){for(var i=0;i<nr;i++){if(d[r-1+i])for(var j=0;j<nc;j++)d[r-1+i][c-1+j]='';}while(d.length&&d[d.length-1].every(function(x){return x==='';}))d.pop();return o;},
setNumberFormat:function(){return o;},setFontWeight:function(){return o;}};return o;}
function __mk(n){var d=[];return {d:d,getLastRow:function(){return d.length;},getMaxRows:function(){return 1000;},
getLastColumn:function(){return d.reduce(function(m,r){return Math.max(m,r.length);},0);},
appendRow:function(r){d.push(r.slice());},getDataRange:function(){return __rng(d,1,1,Math.max(d.length,1),Math.max(this.getLastColumn(),1));},
getRange:function(r,c,nr,nc){return __rng(d,r,c,nr||1,nc||1);},setFrozenRows:function(){},clear:function(){d.length=0;}};}
var SpreadsheetApp={getActiveSpreadsheet:function(){return {getSheetByName:function(n){return __sheets[n]||null;},insertSheet:function(n){return __sheets[n]=__mk(n);},getUrl:function(){return '#sheet';}};}};
var LockService={getScriptLock:function(){return {waitLock:function(){},releaseLock:function(){}};}};
var Session={getScriptTimeZone:function(){return 'America/Toronto';}};
var Utilities={getUuid:function(){return 'xxxxxxxx-xxxx-xxxx'.replace(/x/g,function(){return (Math.random()*16|0).toString(16);});},formatDate:function(d){return d.toISOString().slice(0,10);}};
var __canned='[]';
var PropertiesService={getScriptProperties:function(){return {getProperty:function(k){return k==='ANTHROPIC_API_KEY'?'test':null;}};}};
var __card={pricing:{tcgplayer:{unit:'USD',updated:'2026-11-29T16:33:48.888Z',holofoil:{marketPrice:4.6},reverseHolofoil:{marketPrice:0.4}}}};
var UrlFetchApp={fetchAll:function(rs){return rs.map(function(){return {getResponseCode:function(){return 200;},getContentText:function(){return JSON.stringify(__card);}};});},fetch:function(){return {getResponseCode:function(){return 200;},getContentText:function(){return JSON.stringify({content:[{type:'text',text:__canned}]});}};}};
