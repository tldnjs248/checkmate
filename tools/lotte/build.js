/* 롯데시네마 상세 조립기 — node tools/lotte/build.js
   parts/ 의 조각을 차례대로 이어 저장소 뿌리에 세 파일을 만든다.
     case-lotte-cinema.js  CASE_TOC + CASE_PAGE(마크업) + 아래 두 파일 불러오기
     case-lotte.css        _base.css + 조각 css
     case-lotte.js         _base.js + 조각 js
   절 짜임은 아래 SECTIONS 가 정한다. 조각 html 은 .bk2 블록만 담는다. */
const fs=require('fs'),path=require('path');
const P=path.join(__dirname,'parts'),OUT=path.resolve(__dirname,'..','..');
const SECTIONS=require('./sections.js');
const rd=f=>fs.existsSync(path.join(P,f))?fs.readFileSync(path.join(P,f),'utf8'):'';
let html='',css=rd('_base.css'),js=rd('_base.js'),missing=[];
SECTIONS.forEach((s,i)=>{
  html+=`<section class="st" id="${s.id}" data-lbg>\n<header class="st-h">\n<p class="st-no">${String(i+1).padStart(2,'0')}</p>\n<h2 class="st-n">${s.name}</h2>\n`+(s.chips&&s.chips.length?`<div class="st-m">${s.chips.map(c=>`<span>${c}</span>`).join('')}</div>\n`:'')+`</header>\n`;
  s.parts.forEach(p=>{const h=rd(p+'.html');if(!h)missing.push(p);html+=`<!-- ▼ ${p} -->\n${h}\n`;css+=rd(p+'.css')?`\n/* ▼ ${p} */\n${rd(p+'.css')}`:'';js+=rd(p+'.js')?`\n/* ▼ ${p} */\n${rd(p+'.js')}`:'';});
  html+='</section>\n';
});
const head=rd('_head.html'),tail=rd('_tail.html');
const ver=(Date.now()/1000|0).toString(36);
const page=`/* 롯데시네마 상세 본문 — tools/lotte/build.js 가 만든다. 손으로 고치지 않는다.
   원자료: 팀 발표 웹 https://hangnar.github.io/movie-research-slide/ (뉴스 영상 ~ 팀 회고) */
window.CASE_TOC=${JSON.stringify(SECTIONS.map(s=>[s.id,s.name]))};
window.CASE_PAGE=${JSON.stringify(head+html+tail)};
(function(){var q=((document.querySelector('script[src^="case-lotte-cinema.js"]')||{}).src||'').split('?')[1];q=q?'?'+q:'?b=${ver}';
var l=document.createElement('link');l.rel='stylesheet';l.href='case-lotte.css'+q;document.head.appendChild(l);
var s=document.createElement('script');s.src='case-lotte.js'+q;document.head.appendChild(s);})();
`;
fs.writeFileSync(path.join(OUT,'case-lotte-cinema.js'),page);
fs.writeFileSync(path.join(OUT,'case-lotte.css'),css);
fs.writeFileSync(path.join(OUT,'case-lotte.js'),js);
console.log('ok',SECTIONS.length,'sections · html',html.length,'css',css.length,'js',js.length,missing.length?'· 빈 조각 '+missing.join(' '):'');
