/* 이력서 · 자기소개서 뷰어 (2026-12-16 사용자 지정 "이력서나 자기소개서도 다 뷰어로 열리고 다운로드 받을 수 있게")
   여섯 쪽의 이력서 · 자기소개서 PDF 링크(href 로 찾음)를 누르면 PDF 를 바로 받지 않고 이 뷰어로 연다.
   쪽 그림은 images/docs/resume · cover/p00N.webp — PDF 를 바꾸면 scratchpad pdf2webp.js(가로 1400 · .85)로 다시 뽑고 n 을 맞춘다.
   생김새는 상세 페이지 문서 뷰어(#sdv)와 같게: 짙은 바탕 · 위 띠(제목 · 다운로드 · 닫기). A4 세로라 쪽을 세로로 이어 읽는다.
   Ctrl/⌘ · 가운데 단추로 누르면 원래대로 PDF 를 새 탭에서 연다. */
(function(){
var DOCS={
  resume:{title:'이력서',file:'주시원_이력서.pdf',dir:'resume',n:2},
  cover:{title:'자기소개서',file:'주시원_자기소개서.pdf',dir:'cover',n:2}
};
var V='?v=1';
function keyOf(a){var h=decodeURIComponent(a.getAttribute('href')||'');for(var k in DOCS)if(h===DOCS[k].file||h.slice(-DOCS[k].file.length-1)==='/'+DOCS[k].file)return k;return null}

var css=
'.dv{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;background:rgba(10,10,10,.96);opacity:0;transition:opacity 260ms cubic-bezier(.2,.8,.2,1);color:#fff}'+
'.dv[hidden]{display:none}.dv.on{opacity:1}'+
'.dv-top{flex:none;display:flex;align-items:center;gap:8px;height:64px;padding:env(safe-area-inset-top,0px) max(16px,env(safe-area-inset-right,0px)) 0 max(20px,env(safe-area-inset-left,0px))}'+
'.dv-tabs{display:flex;gap:4px;min-width:0}'+
'.dv-tab{height:40px;padding:0 14px;border:0;border-radius:4px;background:transparent;color:rgba(255,255,255,.55);font:inherit;font-size:16px;font-weight:600;letter-spacing:-.02em;cursor:pointer;white-space:nowrap}'+
'.dv-tab:hover{color:#fff}.dv-tab[aria-selected="true"]{background:rgba(255,255,255,.14);color:#fff}'+
'.dv-sp{flex:1}'+
'.dv-dl,.dv-x{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:40px;border:0;border-radius:4px;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer;white-space:nowrap}'+
'.dv-dl{padding:0 14px 0 12px}.dv-x{width:40px}'+
'.dv-dl:hover,.dv-x:hover{background:rgba(255,255,255,.26)}'+
'.dv svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'+
'.dv-sc{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:8px max(20px,env(safe-area-inset-right,0px)) calc(40px + env(safe-area-inset-bottom,0px)) max(20px,env(safe-area-inset-left,0px));-webkit-overflow-scrolling:touch}'+
'.dv-pgs{display:flex;flex-direction:column;align-items:center;gap:16px;transform:translateY(12px);transition:transform 420ms cubic-bezier(.2,.8,.2,1)}'+
'.dv.on .dv-pgs{transform:none}'+
'.dv-pgs img{display:block;width:min(100%,880px);height:auto;aspect-ratio:1400/1980;border-radius:3px;background:#fff}'+
'.dv :focus-visible{outline:2px solid #fff;outline-offset:2px}'+
'@media (max-width:640px){.dv-top{padding-left:max(12px,env(safe-area-inset-left,0px));padding-right:max(12px,env(safe-area-inset-right,0px))}.dv-tab{padding:0 10px;font-size:15px}.dv-dl{width:40px;padding:0}.dv-dl span{display:none}.dv-sc{padding-left:12px;padding-right:12px}.dv-pgs{gap:10px}}'+
'@media (prefers-reduced-motion:reduce){.dv,.dv-pgs{transition:none}}';

var el,sc,pgs,dl,open=false,cur='',from=null;
function build(){
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  el=document.createElement('div');el.className='dv';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','서류 보기');
  var tabs='';for(var k in DOCS)tabs+='<button class="dv-tab" type="button" role="tab" data-k="'+k+'">'+DOCS[k].title+'</button>';
  el.innerHTML='<div class="dv-top"><div class="dv-tabs" role="tablist" aria-label="서류 고르기">'+tabs+'</div><span class="dv-sp"></span>'+
    '<a class="dv-dl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5v10.5M7.5 10.5 12 15l4.5-4.5M5.5 19h13"/></svg><span>다운로드</span></a>'+
    '<button class="dv-x" type="button" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>'+
    '<div class="dv-sc" tabindex="-1"><div class="dv-pgs"></div></div>';
  document.body.appendChild(el);
  sc=el.querySelector('.dv-sc');pgs=el.querySelector('.dv-pgs');dl=el.querySelector('.dv-dl');
  el.querySelector('.dv-x').addEventListener('click',hide);
  [].forEach.call(el.querySelectorAll('.dv-tab'),function(b){b.addEventListener('click',function(){load(b.dataset.k)})});
  /* 쪽 바깥(어두운 곳)을 누르면 닫힘 */
  sc.addEventListener('click',function(e){if(e.target===sc||e.target===pgs)hide()});
  el.addEventListener('keydown',function(e){
    if(e.key==='Escape'){e.preventDefault();hide();return}
    if(e.key==='Tab'){var f=[].filter.call(el.querySelectorAll('button,a[href]'),function(x){return x.offsetParent});if(!f.length)return;var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  });
}
function load(k){
  var D=DOCS[k];if(!D)return;cur=k;
  [].forEach.call(el.querySelectorAll('.dv-tab'),function(b){b.setAttribute('aria-selected',b.dataset.k===k?'true':'false')});
  dl.href=D.file;dl.setAttribute('download',D.file);dl.setAttribute('aria-label',D.title+' PDF 다운로드');
  var h='';for(var i=1;i<=D.n;i++)h+='<img src="images/docs/'+D.dir+'/p'+String(i).padStart(3,'0')+'.webp'+V+'" alt="'+D.title+' '+i+'쪽 / '+D.n+'쪽" decoding="async"'+(i>1?' loading="lazy"':'')+'>';
  pgs.innerHTML=h;sc.scrollTop=0;
}
function lock(on){var de=document.documentElement;if(on){var sw=innerWidth-de.clientWidth;de.style.overflow='hidden';if(sw>0)document.body.style.paddingRight=sw+'px'}else{de.style.overflow='';document.body.style.paddingRight=''}}
function show(k){
  if(!el)build();from=document.activeElement;load(k);el.hidden=false;open=true;lock(true);
  requestAnimationFrame(function(){el.classList.add('on')});
  var t=el.querySelector('.dv-tab[aria-selected="true"]');t&&t.focus({preventScroll:true});
}
function hide(){if(!open)return;open=false;el.classList.remove('on');lock(false);setTimeout(function(){if(!open)el.hidden=true},260);if(from&&from.focus)from.focus({preventScroll:true})}

document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href]');if(!a||(el&&el.contains(a)))return;
  var k=keyOf(a);if(!k)return;
  e.preventDefault();show(k);
},true);
window.__docview=show;
})();
