/**
 * A small script placed at the very top of every game's HTML, before the game's own code.
 *
 * Games run in a sealed frame so an uploaded game can never touch a visitor's account.
 * Sealed frames normally lose localStorage, cookies and file-based Web Workers, which many
 * AI-written games rely on. This gives them working stand-ins, and saves progress by
 * handing it to the page around the game.
 *
 * It must stay plain, old-style JavaScript with no dependencies.
 */
export const SHIM = `(function(){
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
if(W.Worker){var N=W.Worker,Wk=function(u,o){try{var a=new URL(u,document.baseURI).href;if(!/^(blob|data):/.test(a)){var s=o&&o.type==="module"?"import "+JSON.stringify(a)+";":"importScripts("+JSON.stringify(a)+");";u=URL.createObjectURL(new Blob([s],{type:"text/javascript"}))}}catch(e){}return new N(u,o)};Wk.prototype=N.prototype;W.Worker=Wk}
}
W.addEventListener("keydown",function(e){var t=e.target,n=t&&t.tagName;if(n==="INPUT"||n==="TEXTAREA"||n==="SELECT"||(t&&t.isContentEditable))return;var d=document.documentElement;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown","Home","End"].indexOf(e.key)>=0||(e.key===" "&&n!=="BUTTON")){if(d.scrollHeight<=W.innerHeight+4)e.preventDefault()}});
W.addEventListener("pointerdown",function(){W.focus()});
W.addEventListener("load",function(){post({t:"ip:ready"})});
if(boot.preview){
W.addEventListener("error",function(e){post({t:"ip:error",message:e.message||("Could not load "+((e.target&&(e.target.src||e.target.href))||"a file"))})},true);
W.addEventListener("unhandledrejection",function(e){post({t:"ip:error",message:String((e.reason&&e.reason.message)||e.reason)})});
document.addEventListener("securitypolicyviolation",function(e){post({t:"ip:blocked",url:e.blockedURI})});
var g=HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext=function(k,o){if(/webgl/.test(k))o=Object.assign({},o,{preserveDrawingBuffer:true});return g.call(this,k,o)};
W.addEventListener("message",function(e){if(e.source!==W.parent||!e.data||e.data.t!=="ip:snap")return;
W.requestAnimationFrame(function(){try{var best=null;document.querySelectorAll("canvas").forEach(function(c){if(!best||c.width*c.height>best.width*best.height)best=c});
if(!best||best.width<64)return post({t:"ip:snap",error:"no-canvas"});post({t:"ip:snap",image:best.toDataURL("image/webp",.92)})}catch(x){post({t:"ip:snap",error:String(x.message||x)})}})});
}
})();`
