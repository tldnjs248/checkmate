/* 상세 맨 위 두 장(프로젝트 요약 · 프로젝트에서 나의 역할)을 시안에서 진짜 쪽으로 옮긴다 (2026-12-27).
   원본: _시안/onepage2.js · onepage2.css · _시안/data/copy2-<id>.json · media2-<id>.json (시안 폴더는 커밋하지 않는다)
   결과: 뿌리 case-top.js(자료를 안에 넣음) · case-top.css · images/top/<그림>
   실행: node tools/top/build.js  — 시안을 고친 뒤 다시 돌리고 project-detail.html 의 case-top ?v 를 올린다 */
const fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..','..'),S=path.join(R,'_시안');
const IDS=['lotte-cinema'];
const data={};
for(const id of IDS){
  const copy=JSON.parse(fs.readFileSync(path.join(S,'data','copy2-'+id+'.json'),'utf8'));
  const media=JSON.parse(fs.readFileSync(path.join(S,'data','media2-'+id+'.json'),'utf8'));
  /* 해결을 표(pairs)로 쓰면 해결 카드 그림은 싣지 않는다 */
  const used=new Set();
  (copy.mine.groups||[]).forEach(g=>(g.items||[]).forEach(it=>it.key&&used.add(it.key)));
  if(!(copy.summary.pairs||[]).length)(copy.summary.solutions||[]).forEach(s=>used.add(s.key));
  const m={};
  const move=src=>{if(!src||!src.startsWith('_시안/'))return src;const name=path.basename(src);
    fs.copyFileSync(path.join(R,src),path.join(R,'images','top',name));return 'images/top/'+name};
  for(const k of used){const v=JSON.parse(JSON.stringify(media[k]||{kind:'none'}));delete v.why;
    if(v.src)v.src=move(v.src);(v.items||[]).forEach(p=>{p.src=move(p.src)});
    if(v.web)v.web.src=move(v.web.src);if(v.web2)v.web2.src=move(v.web2.src);
    if(v.video){v.video.src=move(v.video.src);v.video.poster=move(v.video.poster)}
    m[k]=v}
  delete copy._doc;delete copy.summary._pairs;
  data[id]={copy,media:m};
}
let js=fs.readFileSync(path.join(S,'onepage2.js'),'utf8');
/* 자료 읽기 → 안에 넣은 자료 */
js=js.replace(/\/\* ── 자료 읽기 ── \*\/[\s\S]*?var data=Promise\.all\(\[get\('copy2'\),get\('media2'\)\]\);/,
  "/* ── 자료 — tools/top/build.js 가 넣음 ── */\nvar TOP="+JSON.stringify(data)+";\nif(!TOP[id])return;\nvar data=Promise.resolve([TOP[id].copy,TOP[id].media]);");
js=js.replace("var DATA='_시안/data/';\n","");
/* <base> 가 없는 진짜 쪽이라 #앵커 가로채기는 뺀다 */
js=js.replace(/\n\/\* ── <base href="\.\.\/"> 를 쓰므로[\s\S]*?\n\}\);\n/,'\n');
js=js.replace(/^\/\* ═+[\s\S]*?═+ \*\/\n/,'/* 상세 맨 위 두 장 — 「프로젝트 요약」 · 「프로젝트에서 나의 역할」. 만든 곳: tools/top/build.js (원본 _시안/onepage2.js). 손으로 고치지 말 것 */\n');
if(/['"]_시안\//.test(js)){const i=js.search(/['"]_시안\//);throw new Error('_시안 경로가 남았다: '+js.slice(Math.max(0,i-80),i+40))}
fs.writeFileSync(path.join(R,'case-top.js'),js);
let css=fs.readFileSync(path.join(S,'onepage2.css'),'utf8');
css=css.replace(/^\/\* ═+[\s\S]*?═+ \*\/\n/,'/* 상세 맨 위 두 장. 만든 곳: tools/top/build.js (원본 _시안/onepage2.css). 손으로 고치지 말 것 */\n');
fs.writeFileSync(path.join(R,'case-top.css'),css);
console.log('ok',Object.keys(data),fs.readdirSync(path.join(R,'images','top')));
