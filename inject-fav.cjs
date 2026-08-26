const fs=require('fs');
const path=require('path');
const dir='Q:/alphine/hy3/html-gallery';
const MARK='__hy3FAV__';
const snippet =
'<button id="favBtn" type="button" style="position:fixed;top:14px;right:14px;z-index:99999;cursor:pointer;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:9px 15px;font:600 14px/1 \'Space Grotesk\',system-ui,sans-serif;background:rgba(20,20,30,.72);color:#fff;backdrop-filter:blur(6px);box-shadow:0 4px 18px rgba(0,0,0,.35)">&#9734; Favorit</button>\n'+
'<script>/*'+MARK+'*/(function(){try{var KEY="hy3_fav";var file=location.pathname.split("/").pop();'+
'function get(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}'+
'function set(a){localStorage.setItem(KEY,JSON.stringify(a))}'+
'var btn=document.getElementById("favBtn");'+
'function render(){var f=get();var on=f.indexOf(file)>-1;btn.textContent=(on?"\\u2605 ":"\\u2606 ")+"Favorit";btn.style.background=on?"rgba(255,79,216,.9)":"rgba(20,20,30,.72)"}'+
'btn.addEventListener("click",function(){var f=get();var i=f.indexOf(file);if(i>-1)f.splice(i,1);else f.push(file);set(f);render()});'+
'render()}catch(e){}})();</'+'script>\n';
let added=0;
for(let i=1;i<=100;i++){
  const fpath=path.join(dir,'design-'+String(i).padStart(3,'0')+'.html');
  let s=fs.readFileSync(fpath,'utf8');
  // strip any previous fav button+script (idempotent re-inject)
  s=s.replace(/<button id="favBtn"[\s\S]*?<\/script>\s*/g,'');
  const idx=s.lastIndexOf('</body>');
  if(idx===-1){console.log('NO </body> in',fpath);continue;}
  s=s.slice(0,idx)+snippet+s.slice(idx);
  fs.writeFileSync(fpath,s);
  added++;
}
console.log('re-injected',added);
