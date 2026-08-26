const fs=require('fs');
const path=require('path');
const dir='Q:/alphine/hy3/html-gallery';
const marker='hy3_last';
const snippet='<script>try{localStorage.setItem("hy3_last",location.pathname.split("/").pop())}catch(e){}</script>\n';
let added=0,skip=0;
for(let i=1;i<=100;i++){
  const f=path.join(dir,'design-'+String(i).padStart(3,'0')+'.html');
  let s=fs.readFileSync(f,'utf8');
  if(s.includes(marker)){skip++;continue;}
  const idx=s.indexOf('</body>');
  if(idx===-1){console.log('NO </body> in',f);continue;}
  s=s.slice(0,idx)+snippet+s.slice(idx);
  fs.writeFileSync(f,s);
  added++;
}
console.log('added',added,'skip',skip);
