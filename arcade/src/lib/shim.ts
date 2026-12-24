/**
 * A small script placed at the very top of every game's HTML, before the game's own code.
 *
 * Games run in a sealed frame so an uploaded game can never touch a visitor's account.
 * Sealed frames normally lose localStorage, cookies and file-based Web Workers, which many
 * AI-written games rely on. This gives them working stand-ins, and saves progress by
 * handing it to the page around the game. Games made in Claude's chat save with window.storage;
 * that works here too, on top of the same store.
 *
 * It also makes games written for a computer usable on phones: it tells the page how much room
 * the game needs so it can be scaled to fit, turns on-screen buttons into key presses, and
 * lets a finger act as the mouse in games that only know about mice.
 *
 * It also carries scores to the leaderboard. A game can call postHighScore(1234), and games that
 * were never written for this site work too: their saved "best" or "highscore" is noticed, and so
 * is a "Score: 120" on their screen (see WATCH).
 *
 * It must stay plain, old-style JavaScript with no dependencies.
 */

/**
 * Reads the numbers a game shows, such as "Score: 120" or "Coins 7", from the page and from
 * canvas drawing. In the uploader it names every number it finds, so the creator can choose.
 * On a game page it follows only the chosen one (boot.watch) and reports it when a round ends:
 * when the number falls back, when "Game over" appears, or when it has stood still for a while.
 * Such scores are sent under the name "@score", "@coins" and so on.
 */
const WATCH = String.raw`
var only=typeof boot.watch==="string"?boot.watch:"";
if(boot.preview||only){
var NUMBER=/^\s*[-\d][\d,.: ]*$/,OVER=/game\s*over|you (died|lose|lost|win|won|crashed)|play again|try again|final score|time.?s up/i,
NOISE=/\b(hi|high|highest|best|top|max|record|last|prev|previous|target|goal|need|enemy|enemies|opponent|cpu|computer|player|version|fps|copyright|press|key|to)\b|^(hi|high|best|top|max)[a-z]*scores?$/,
now={},count=0,overAt=0,before="",memo={},size=0;
var label=function(t){t=t.replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase().replace(/[^a-z\u00c0-\u024f]+/g," ").trim();
var end=/^(your|final|total) (score|points)$|^you scored$/.test(t);
t=t.replace(/^((you|your|my|the|final|total|current)\s)+/,"").replace(/^scored?$/,"score").replace(/^pts$/,"points");
return t.length<2||t.length>24||NOISE.test(t)?null:{name:t,end:end}};
var amount=function(n,sec){n=Number(n.replace(/,/g,""));return sec?n*60+Number(sec):n};
var pairs=function(t){var out=[],m,l,re;
if(/^\s*\d/.test(t)){re=/(\d[\d,]*(?:\.\d+)?)(?::(\d\d(?:\.\d+)?))?\s*([A-Za-z\u00c0-\u024f][A-Za-z\u00c0-\u024f ]{0,24})/g;while((m=re.exec(t))){l=label(m[3]);if(l)out.push([l,amount(m[1],m[2])])}}
else{re=/([A-Za-z\u00c0-\u024f][A-Za-z\u00c0-\u024f ._-]{0,24}?)\s*[:=|#]?\s*(-?\d[\d,]*(?:\.\d+)?)(?::(\d\d(?:\.\d+)?))?/g;while((m=re.exec(t))){l=label(m[1]);if(l)out.push([l,amount(m[2],m[3])])}}
return out};
var tell=function(name,s){if(s.v===s.sent||!(s.moved||s.end))return;s.sent=s.v;post({t:"ip:score",score:s.v,key:"@"+name})};
var saw=function(l,v){if(!isFinite(v)||(only&&l.name!==only))return;var s=now[l.name];
if(!s){if(count++>14)return;now[l.name]={v:v,at:Date.now(),sent:null,moved:false,end:l.end};if(boot.preview)post({t:"ip:see",name:l.name,value:v});return}
if(l.end)s.end=true;if(v===s.v)return;
if(v<s.v&&v<=s.v/2)tell(l.name,s);
s.v=v;s.at=Date.now();s.moved=true};
var drawn=function(t){t=String(t);if(!t||t.length>90)return;
if(OVER.test(t))overAt=Date.now();
if(NUMBER.test(t)){if(before)pairs(before+" "+t).forEach(function(p){saw(p[0],p[1])});before="";return}
if(!/\d/.test(t)){before=t.length<27?t:"";return}
before="";var list=memo[t];if(!list){if(++size>400){memo={};size=0}list=memo[t]=pairs(t)}
for(var i=0;i<list.length;i++)saw(list[i][0],list[i][1])};
[W.CanvasRenderingContext2D,W.OffscreenCanvasRenderingContext2D].forEach(function(C){if(C&&C.prototype.fillText)["fillText","strokeText"].forEach(function(k){var was=C.prototype[k];C.prototype[k]=function(t){try{drawn(t)}catch(e){}return was.apply(this,arguments)}})});
var shown=function(e){return e.checkVisibility?e.checkVisibility({opacityProperty:true,visibilityProperty:true,checkOpacity:true,checkVisibilityCSS:true}):e.getClientRects().length>0};
var page=function(){var b=document.body;if(!b)return;var w=document.createTreeWalker(b,4),n,i=0,had={};
while((n=w.nextNode())&&i++<1500){var t=n.data,p=n.parentElement;if(!p||t.length>160||!/\S/.test(t)||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|OPTION)$/.test(p.tagName))continue;
if(OVER.test(t)&&shown(p))overAt=Date.now();
if(!/\d/.test(t)||!shown(p))continue;
var list=NUMBER.test(t)?[]:pairs(t),q=p;
if(!list.length&&NUMBER.test(t))for(var k=0;k<3&&q&&q!==b&&!list.length;k++,q=q.parentElement){
var id=label((q.id||"").replace(/value|val|display|text|count|counter|num|number|label|el|ui|hud|box/gi," "));if(id&&/^(score|points|coins|level|wave|distance|kills|gold|stars|money|cash|lines|floors?|streak|combo|time|moves|gems|height|depth)s?$/.test(id.name)){list=[[id,amount(t.trim().split(":")[0],t.trim().split(":")[1])]];break}
var all=q.textContent;if(all.length<70)list=pairs(all)}
for(k=0;k<list.length;k++)if(!had[list[k][0].name]){had[list[k][0].name]=1;saw(list[k][0],list[k][1])}}};
setInterval(function(){try{page()}catch(e){}var t=Date.now(),wait=t-overAt<1500?500:4000;for(var k in now)if(t-now[k].at>=wait)tell(k,now[k])},350);
}
`

export const SHIM = `(function(){
if(window.parent===window){try{window.stop()}catch(e){}document.documentElement.textContent="Open this game from its own page.";return}
var W=window,boot={};try{boot=JSON.parse(W.name||"{}")}catch(e){}
if(!boot||boot.ip!==1)boot={};W.name="";
var post=function(m){try{W.parent.postMessage(m,"*")}catch(e){}};
var sealed=false;try{W.localStorage.length}catch(e){sealed=true}
if(sealed){
var make=function(init,changed){
var m=new Map(Object.entries(init||{}));
var api={getItem:function(k){k=String(k);return m.has(k)?m.get(k):null},setItem:function(k,v){m.set(String(k),String(v));changed(m)},removeItem:function(k){m.delete(String(k));changed(m)},clear:function(){m.clear();changed(m)},key:function(i){var k=Array.from(m.keys())[i];return k===undefined?null:k}};
return new Proxy(api,{get:function(t,k){if(k==="length")return m.size;if(k in t)return t[k];return typeof k==="string"&&m.has(k)?m.get(k):undefined},set:function(t,k,v){t.setItem(k,v);return true},deleteProperty:function(t,k){t.removeItem(k);return true},has:function(t,k){return k in t||m.has(String(k))},ownKeys:function(){return Array.from(m.keys())},getOwnPropertyDescriptor:function(t,k){return m.has(String(k))?{value:m.get(String(k)),writable:true,enumerable:true,configurable:true}:undefined}})};
var timer=0,last=null,flush=function(){timer=0;if(last)post({t:"ip:save",data:Object.fromEntries(last)})};
var local=make(boot.save,function(m){last=m;if(!timer)timer=setTimeout(flush,250)});
W.addEventListener("pagehide",flush);
var def=function(o,k,v){try{Object.defineProperty(o,k,{value:v,configurable:true})}catch(e){}};
def(W,"localStorage",local);def(W,"sessionStorage",make({},function(){}));def(W,"indexedDB",undefined);
var jar="";try{Object.defineProperty(document,"cookie",{configurable:true,get:function(){return jar},set:function(v){var p=String(v).split(";")[0],k=p.split("=")[0].trim();var l=jar?jar.split("; ").filter(function(x){return x.split("=")[0]!==k}):[];l.push(p.trim());jar=l.join("; ")}})}catch(e){}
}
if(!W.storage){var keep=function(f){return function(a,b){return new Promise(function(ok,no){try{ok(f(String(a===undefined?"":a),b))}catch(e){no(e)}})}},ls=function(){return W.localStorage};
W.storage={get:keep(function(k){var v=ls().getItem(k);if(v===null)throw new Error("Key not found: "+k);return{key:k,value:v,shared:false}}),set:keep(function(k,v){ls().setItem(k,v);return{key:k,value:v,shared:false}}),"delete":keep(function(k){ls().removeItem(k);return{key:k,deleted:true,shared:false}}),list:keep(function(p){var a=[],i;for(i=0;i<ls().length;i++)if(ls().key(i).indexOf(p)===0)a.push(ls().key(i));return{keys:a,prefix:p,shared:false}})}}
if(sealed){
if(W.Worker){var N=W.Worker,Wk=function(u,o){try{var a=new URL(u,document.baseURI).href;if(!/^(blob|data):/.test(a)){var s=o&&o.type==="module"?"import "+JSON.stringify(a)+";":"importScripts("+JSON.stringify(a)+");";u=URL.createObjectURL(new Blob([s],{type:"text/javascript"}))}}catch(e){}return new N(u,o)};Wk.prototype=N.prototype;W.Worker=Wk}
}
W.addEventListener("keydown",function(e){var t=e.target,n=t&&t.tagName;if(n==="INPUT"||n==="TEXTAREA"||n==="SELECT"||(t&&t.isContentEditable))return;var d=document.documentElement;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown","Home","End"].indexOf(e.key)>=0||(e.key===" "&&n!=="BUTTON")){if(d.scrollHeight<=W.innerHeight+4)e.preventDefault()}});
W.addEventListener("pointerdown",function(){W.focus()});
var seen={},add=EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener=function(t){seen[t]=1;return add.apply(this,arguments)};
var uses=function(list){return list.some(function(t){if(seen[t]||W["on"+t]||document["on"+t]||(document.body&&document.body["on"+t]))return true;var c=document.querySelectorAll("canvas,[id]");for(var i=0;i<c.length&&i<200;i++)if(c[i]["on"+t])return true;return false})};
var drag=null,mouse=function(type,p,at){at.dispatchEvent(new MouseEvent(type,{bubbles:true,cancelable:true,view:W,clientX:p.clientX,clientY:p.clientY,screenX:p.screenX,screenY:p.screenY,button:0,buttons:type==="mouseup"||type==="click"?0:1}))};
add.call(document,"touchstart",function(e){if(drag||e.touches.length!==1)return;var at=e.target;if(at.closest&&at.closest("a,button,input,select,textarea,label,[onclick]"))return;
if(uses(["touchstart","touchmove","touchend","pointerdown","pointermove","pointerup"])||!uses(["mousedown","mousemove","mouseup"]))return;
var p=e.changedTouches[0];drag={id:p.identifier,at:at};if(e.cancelable)e.preventDefault();W.focus();mouse("mousemove",p,at);mouse("mousedown",p,at)},{capture:true,passive:false});
["touchmove","touchend","touchcancel"].forEach(function(t){add.call(document,t,function(e){if(!drag)return;for(var i=0;i<e.changedTouches.length;i++){var p=e.changedTouches[i];if(p.identifier!==drag.id)continue;if(e.cancelable)e.preventDefault();var at=document.elementFromPoint(p.clientX,p.clientY)||drag.at;if(t==="touchmove")mouse("mousemove",p,at);else{mouse("mouseup",p,at);if(at===drag.at)mouse("click",p,at);drag=null}return}},{capture:true,passive:false})});
var NUM={ArrowLeft:37,ArrowUp:38,ArrowRight:39,ArrowDown:40,Space:32,Enter:13,ShiftLeft:16,ControlLeft:17,Escape:27,Tab:9},NAME={Space:" ",ShiftLeft:"Shift",ControlLeft:"Control"},holds={};
var press=function(code,down,again){var l=code.replace(/^(Key|Digit)/,""),key=NAME[code]||(l!==code?l.toLowerCase():code),n=NUM[code]||l.charCodeAt(0),a=document.activeElement;
if(!a||a===document.body)a=document.querySelector("canvas[tabindex]")||document.body||document;
var send=function(type){var e=new KeyboardEvent(type,{key:key,code:code,bubbles:true,cancelable:true,repeat:!!again,shiftKey:code==="ShiftLeft"&&down});["keyCode","which"].forEach(function(k){Object.defineProperty(e,k,{value:n})});return a.dispatchEvent(e)};
send(down?"keydown":"keyup");if(down&&key.length===1&&!again)send("keypress")};
add.call(W,"message",function(e){var d=e.data;if(e.source!==W.parent||!d||d.t!=="ip:key"||!/^(Arrow(Left|Right|Up|Down)|Key[A-Z]|Digit[0-9]|Space|Enter|Escape|Tab|ShiftLeft|ControlLeft)$/.test(d.code))return;
clearInterval(holds[d.code]);delete holds[d.code];press(d.code,!!d.down);
if(d.down){var from=Date.now();holds[d.code]=setInterval(function(){if(Date.now()-from>400)press(d.code,true,true)},50)}});
var told="",before="",measure=function(){var b=document.body,de=document.documentElement;if(!b||!W.innerWidth)return;var iw=W.innerWidth,ih=W.innerHeight,c=null,r=null;
document.querySelectorAll("canvas").forEach(function(x){var q=x.getBoundingClientRect();if(q.width*q.height>(r?r.width*r.height:4000)&&getComputedStyle(x).visibility!=="hidden"){c=x;r=q}});
var w=Math.max(de.scrollWidth,b.scrollWidth,r?r.width:0),tall=Math.max(de.scrollHeight,b.scrollHeight),h=ih,up=1,fixed=/hidden|clip/.test(getComputedStyle(b).overflowY+getComputedStyle(de).overflowY);
if(r){var end=Math.max(r.height,r.bottom+W.scrollY);h=tall<=1.6*Math.max(ih,end)?Math.max(tall,r.height):end}else if(tall<=1.35*ih||fixed)h=Math.min(tall,3*ih);
if(r&&w<=iw+3&&h<=ih+3&&r.width<iw*.9&&r.height<ih*.9){var L=r.left,R=r.right,T=r.top,B=r.bottom,n=b.querySelectorAll("*"),i;
for(i=0;i<n.length&&i<400;i++){if(/^(SCRIPT|STYLE|LINK|META|TITLE|OPTION)$/.test(n[i].tagName))continue;var q=n[i].getBoundingClientRect();if(q.width<2||q.height<2)continue;if(q.width<iw-24){L=Math.min(L,q.left);R=Math.max(R,q.right)}if(q.height<ih-24){T=Math.min(T,q.top);B=Math.max(B,q.bottom)}}
up=Math.min(iw/(R-L+16),ih/(B-T+16))}
var m={t:"ip:size",w:Math.ceil(w),h:Math.ceil(h),iw:iw,ih:ih,up:Math.round(up*50)/50,cw:r?Math.round(r.width):0},s=JSON.stringify(m);if(s===before&&s!==told){told=s;post(m)}before=s};
var checks=0,look=function(){measure();setTimeout(look,++checks<20?300:1500)};add.call(W,"load",look);add.call(W,"resize",function(){told="";before="";checks=0});
var first=true,give=function(n,k){n=Number(n);if(isFinite(n))post(k?{t:"ip:score",score:n,key:k,old:first}:{t:"ip:score",score:n})};
try{Object.defineProperty(W,"postHighScore",{value:function(n){give(n)},configurable:true,writable:true})}catch(e){}
var known={},SCORE=/(hi(gh)?[-_ .]?(est)?[-_ .]?score|best|record|top[-_ .]?score|max[-_ .]?score)/i,note=function(k,v){if(typeof v==="string"&&v.trim()!=="")v=Number(v);if(typeof v!=="number"||!isFinite(v)||known[k]===v)return;known[k]=v;give(v,k)};
setInterval(function(){try{var s=W.localStorage,n=Math.min(s.length,200);for(var i=0;i<n;i++){var k=s.key(i),v=s.getItem(k);if(!v||v.length>200000)continue;if(SCORE.test(k)&&!/^[{[]/.test(v))note(k,v.replace(/^"(.*)"$/,"$1"));else if(v[0]==="{"&&SCORE.test(v)){var o=JSON.parse(v);for(var f in o)if(SCORE.test(f))note(k+"."+f,o[f])}}}catch(e){}first=false},900);
W.addEventListener("load",function(){post({t:"ip:ready"})});
${WATCH}
if(boot.preview){
W.addEventListener("error",function(e){post({t:"ip:error",message:e.message||("Could not load "+((e.target&&(e.target.src||e.target.href))||"a file"))})},true);
var lost=function(u){if(u&&!/^(data|blob|about):/.test(u))post({t:"ip:error",message:"Could not load "+u})};
["Image","Audio"].forEach(function(n){var Real=W[n];if(!Real)return;var Seen=function(){var el=Reflect.construct(Real,arguments,new.target||Real);add.call(el,"error",function(){lost(el.currentSrc||el.src)});return el};Seen.prototype=Real.prototype;W[n]=Seen});
if(W.fetch){var pull=W.fetch;W.fetch=function(){return pull.apply(W,arguments).then(function(r){if(r.status===404)lost(r.url);return r})}}
var ask=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(){add.call(this,"loadend",function(){if(this.status===404)lost(this.responseURL)});return ask.apply(this,arguments)};
W.addEventListener("unhandledrejection",function(e){post({t:"ip:error",message:String((e.reason&&e.reason.message)||e.reason)})});
document.addEventListener("securitypolicyviolation",function(e){post({t:"ip:blocked",url:e.blockedURI})});
var g=HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext=function(k,o){if(/webgl/.test(k))o=Object.assign({},o,{preserveDrawingBuffer:true});return g.call(this,k,o)};
W.addEventListener("message",function(e){if(e.source!==W.parent||!e.data||e.data.t!=="ip:snap")return;
var done=false,go=function(){if(done)return;done=true;try{var best=null;document.querySelectorAll("canvas").forEach(function(c){if(!best||c.width*c.height>best.width*best.height)best=c});
if(!best||best.width<64)return post({t:"ip:snap",error:"no-canvas"});post({t:"ip:snap",image:best.toDataURL("image/webp",.92)})}catch(x){post({t:"ip:snap",error:String(x.message||x)})}};W.requestAnimationFrame(go);setTimeout(go,500)});
}
})();`
