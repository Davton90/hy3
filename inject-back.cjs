const fs=require('fs');
const path=require('path');
const dir='Q:/alphine/hy3/html-gallery';
const MARK='__hy3BACK__';
const STYLE='style="position:fixed;top:14px;left:14px;z-index:99998;text-decoration:none;cursor:pointer;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:9px 15px;font:600 14px/1 \'Space Grotesk\',system-ui,sans-serif;background:rgba(20,20,30,.72);color:#fff;backdrop-filter:blur(6px);box-shadow:0 4px 18px rgba(0,0,0,.35)"';
const btn='<a id="backBtn" href="index.html" '+STYLE+'>&larr; Index</a>\n';
let added=0,skip=0;
const files=[];
for(let i=1;i<=100;i++)files.push(path.join(dir,'design-'+String(i).padStart(3,'0')+'.html'));
files.push(path.join(dir,'shots.html'));
for(const f of files){
  let s=fs.readFileSync(f,'utf8');
  if(s.includes(MARK)){skip++;continue;}
  const idx=s.lastIndexOf('</body>');
  if(idx===-1){console.log('NO </body> in',f);continue;}
  s=s.slice(0,idx)+btn+s.slice(idx);
  fs.writeFileSync(f,s);
  added++;
}
console.log('added',added,'skip',skip);
