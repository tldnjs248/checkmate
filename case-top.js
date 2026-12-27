/* 상세 맨 위 두 장 — 「프로젝트 요약」 · 「프로젝트에서 나의 역할」. 만든 곳: tools/top/build.js (원본 _시안/onepage2.js). 손으로 고치지 말 것 */
(function(){
'use strict';
var id=(new URLSearchParams(location.search)).get('project')||'lotte-cinema';
var FRAME='lc/tp/frame.webp';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* 「 · 」는 앞말에 붙여(NBSP) 줄 머리에 점이 오지 않게 (PARTS.md §59) */
var tx=function(s){return esc(s).replace(/ · /g,' · ')};

/* ── 자료 — tools/top/build.js 가 넣음 ── */
var TOP={"lotte-cinema":{"copy":{"id":"lotte-cinema","summary":{"title":"프로젝트 요약","problem":"특별관마다 무엇이 다른지 앱에서 알 수 없어, 사용자가 영화와 특별관을 탐색하는 데 어려움을 겪었습니다.","evidence":["현장 인터뷰","기사 · 커뮤니티 · 앱 리뷰 18,671건","1차 사용성 평가"],"pairs":[{"problem":"특별관마다 차이를 알 수 없음","basis":"1차 스페셜관 비교 성공률 6%","name":"특별관 상세 미리보기 · 홈 매치 추천","line":"관마다 다른 점과 영화에 맞는 관을 보여 줍니다."},{"problem":"영화 · 영화관 찾기에 오래 걸림","basis":"1차 영화 찾기 평균 40초 · 검색을 못 찾음 7명","name":"통합 검색","line":"영화 · 지역 · 콘텐츠를 검색창 하나에서 찾습니다."},{"problem":"회차를 다시 고르는 과정이 번거로움","basis":"1차 좌석 선택 성공률 37%","name":"같은 조건 다른 회차","line":"고른 조건 그대로 같은 영화관 · 다른 영화관의 회차를 고릅니다."}],"solutions":[{"key":"sol1","no":"01","name":"특별관 상세 미리보기","line":"예매 중에 특별관마다 다른 점을 바로 보여 줍니다."},{"key":"sol2","no":"02","name":"홈 매치 추천","line":"흥행 중인 영화와 잘 맞는 특별관을 홈에서 추천합니다."},{"key":"sol3","no":"03","name":"통합 검색","line":"영화 · 지역 · 콘텐츠를 검색창 하나에서 찾습니다."},{"key":"sol4","no":"04","name":"같은 조건 다른 회차","line":"고른 조건 그대로 같은 영화관 · 다른 영화관의 다른 회차를 고릅니다."}],"results":[{"label":"영화 탐색 성공률","from":76,"to":92,"unit":"%","max":"100%","note":"1차 76% → 최종 92%","gain":"16%p 상승"},{"label":"영화 예매 평균 성공률","from":44,"to":79,"unit":"%","max":"100%","note":"1차 44% → 최종 79%","gain":"35%p 상승"}],"retro":"AI로 사용자 행동을 기록하는 웹 테스트를 직접 만들고, 편리할 것이라 예상한 화면을 사용자가 다르게 쓰는 것을 데이터로 확인했습니다. 처음 세운 판단을 지키기보다 사용자 반응에 맞춰 고치는 방법을 배웠습니다. 다음에는 수치 뒤에 있는 사용자의 선택 이유까지 묻겠습니다."},"mine":{"title":"프로젝트에서 나의 역할","groups":[{"tag":"기획","kind":"text","items":[{"name":"사용성 테스트 분석","line":"녹화 영상과 시선 기록으로 미션별 성공 여부를 분석했습니다.","link":"#s6"},{"name":"일정 관리","line":"팀 일정을 산출물 단위로 나누고 담당과 완성 기준을 정했습니다.","link":"#s8"},{"name":"요구사항 정의","line":"1차 테스트에서 찾은 문제를 요구사항으로 정리했습니다.","link":"#s5"},{"name":"화면설계서","line":"최종 화면설계서에 화면별 구성 요소 · 상태 · 문구를 정리했습니다.","link":"#s8"}],"joint":true},{"tag":"AI","kind":"figure","cols":3,"items":[{"key":"ai1","name":"최종 사용성 테스트 설계 · 제작","line":"미션 8개를 담은 평가 웹을 만들고, 미션 완료를 자동으로 판정하게 했습니다.","link":"#s6"},{"key":"ai2","name":"장표 제작","line":"팀 양식에 맞춰 기획안 장표를 만들었습니다.","link":"doc:plan"},{"key":"ai3","name":"발표 크레딧 영상 제작","line":"팀 발표 웹의 엔딩 크레딧 영상을 AI로 만들었습니다.","joint":true}]},{"tag":"디자인 · 프로토타입","kind":"figure","items":[{"key":"dp1","name":"최종 프로토타입 시안 보완 수정","line":"팀 프로토타입의 UI를 다듬고, 특별관 추천과 예매 탭의 특별관 정보를 넣었습니다.","link":"#s6"}]}]}},"media":{"ai1":{"kind":"phones","items":[{"src":"images/top/lotte_utm_01.webp","cap":"시작 화면","alt":"평가 웹 첫 화면, 시나리오 · 참가자 이름(OOO) · 시작하기 전에 안내 · 「시작할게요」 단추"},{"src":"images/top/lotte_utm_02.webp","cap":"미션 안내","alt":"미션 안내 창, 「1부 · 미션 1 / 8」 · 미션1 영화 찾기 · 1~8 미션 번호 · 「‘숀 더 쉽’을 찾아 선택해 주세요.」"},{"src":"images/top/lotte_utm_03.webp","cap":"미션 진행","alt":"미션 진행 화면, 위에 미션 문장과 「포기하기」 단추, 아래 앱의 「숀 더 쉽」 검색 결과"},{"src":"images/top/lotte_utm_04.webp","cap":"자동 판정","alt":"자동 판정 창, 「완료했어요 · 미션1 영화 찾기 · 숀 더 쉽 예매 버튼 선택 · 1/8 완료」"}]},"ai2":{"kind":"slide","src":"images/docs/lotte-plan/p027.webp","alt":"기획안 26쪽, 「영화, 지역, 콘텐츠를 검색창 하나에서 찾습니다」 장"},"ai3":{"kind":"slide","src":"images/top/ai_f5_credits_title.webp","alt":"엔딩 크레딧 제목 카드, 특별관의 차이가 보이는 예매 경험"},"dp1":{"kind":"phones","items":[{"src":"images/top/lotte_sol2.webp","cap":"홈 매치 추천","alt":"홈 매치 추천 카드, 「수퍼플렉스로 보는 오디세이」와 추천 이유 보기 · 예매하기 단추"},{"src":"images/top/lotte_sol2_alt.webp","cap":"추천 이유 화면","alt":"「영화랑 어울리는 특별관 추천」 화면, 오디세이는 수퍼플렉스에서 보세요 · 달라지는 장면 카드"},{"src":"images/top/lotte_sol1_alt.webp","cap":"예매 탭 관 칩 · 카드","alt":"예매 탭 스페셜 필터, 관 칩(샤롯데 · 수퍼플렉스 · 광음LED · 씨네커플)과 「스페셜관 4곳 · 자세히」 카드"}]}}}};
if(!TOP[id])return;
var data=Promise.resolve([TOP[id].copy,TOP[id].media]);

/* ── 그림 ── */
/* 폰 틀 한 대 — 사이트 부품 .lc-ph 그대로. 누르면 크게 보기 */
function phone(m){
  return '<button class="op2-ph" type="button" data-op2-lb aria-label="'+esc(m.alt)+' 크게 보기">'+
    '<span class="lc-ph"><span class="lc-scr"><img src="'+esc(m.src)+'" alt="'+esc(m.alt)+'" loading="lazy" decoding="async" draggable="false"></span>'+
    '<img class="lc-frm" src="'+FRAME+'" alt="" draggable="false"></span></button>';
}
/* 웹 화면 · 장표 — 16:9 전체, 가는 테두리 하나 */
function shot(m,cls){
  return '<button class="op2-shot'+(cls?' '+cls:'')+'" type="button" data-op2-lb aria-label="'+esc(m.alt)+' 크게 보기">'+
    '<img src="'+esc(m.src)+'" alt="'+esc(m.alt)+'" loading="lazy" decoding="async" draggable="false"></button>';
}
function fig(m){
  if(!m||!m.kind||m.kind==='none')return '';
  if(m.kind==='phone')return '<div class="op2-fig">'+phone(m)+'</div>';
  if(m.kind==='slide')return '<div class="op2-fig"><div class="op2-stage">'+shot(m,'is-slide')+'</div></div>';
  if(m.kind==='combo'){var v=m.video||{};
    /* web2 는 판에 보이지 않고 크게 보기에서 다음 장으로만 넘겨 본다(자동 판정 장면) */
    var w2=m.web2?shot(m.web2).replace('<button ','<button hidden ').replace(' loading="lazy"',''):'';
    return '<div class="op2-fig"><div class="op2-stage op2-combo">'+shot(m.web,'is-web')+w2+
      '<div class="op2-vph"><div class="lc-ph"><div class="lc-scr"><video muted loop playsinline preload="none" poster="'+esc(v.poster)+'" src="'+esc(v.src)+'" aria-label="'+esc(v.alt)+'"></video></div>'+
      '<img class="lc-frm" src="'+FRAME+'" alt=""><button class="op2-play" type="button" aria-label="'+esc(v.alt)+' 재생"><i><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg></i></button></div></div>'+
    '</div></div>'}
  if(m.kind==='phones')return '<div class="op2-fig"><div class="op2-phones">'+(m.items||[]).map(function(p){
    return '<figure>'+phone(p)+(p.cap?'<figcaption>'+tx(p.cap)+'</figcaption>':'')+'</figure>'}).join('')+'</div></div>';
  return '';
}
/* 자세히 → — 절 id(#s6) 또는 doc:plan(기획안 보기 창) */
function more(link){
  if(!link)return '';
  var d=/^doc:(\w+)$/.exec(link);
  if(d)return '<button class="op2-more" type="button" data-op2-doc="'+esc(d[1])+'">자세히 →</button>';
  return '<a class="op2-more" href="'+esc(link)+'">자세히 →</a>';
}

/* ── 1장 프로젝트 요약 ── */
function sheetSummary(c,M){
  var S=c.summary||{},h='';
  h+='<header class="st-h"><h2 class="st-n rv">'+tx(S.title||'프로젝트 요약')+'</h2></header>';
  h+='<p class="hq-l rv">문제</p><p class="hq rv">'+tx(S.problem)+'</p>';
  if((S.evidence||[]).length)h+='<p class="op2-ev rv"><b>근거</b>'+S.evidence.map(tx).join(' · ')+'</p>';
  /* 해결 — 문제 → 해결 두 칸 표(2026-12-27 사용자 지정, 요약 장표 1장과 같은 모양). pairs 가 없으면 옛 카드 */
  if((S.pairs||[]).length){
    h+='<div class="op2-pt rv" role="table" aria-label="문제와 해결">'+
      '<div class="op2-pr op2-ph2" role="row"><p role="columnheader">문제</p><p role="columnheader">해결</p></div>'+
      S.pairs.map(function(p){
        return '<div class="op2-pr" role="row"><div role="cell"><p class="op2-pn">'+tx(p.problem)+'</p><p class="op2-ps">'+tx(p.basis)+'</p></div>'+
          '<div role="cell"><p class="op2-pn is-sol">'+tx(p.name)+'</p><p class="op2-ps">'+tx(p.line)+'</p></div></div>'}).join('')+'</div>';
  }else{
  h+='<p class="hq-l rv">해결</p><div class="op2-g op2-g4">'+(S.solutions||[]).map(function(s,i){
    return '<article class="tile op2-card op2-sol rv" style="--k:'+i+'">'+fig(M[s.key])+
      '<p class="tile-k">'+tx(s.no)+'</p><p class="tile-n">'+tx(s.name)+'</p><p class="tile-t">'+tx(s.line)+'</p></article>'}).join('')+'</div>';
  }
  var R=S.results||[];
  if(R.length)h+='<p class="hq-l rv">성과</p><div class="res rv">'+R.map(function(r){
    return '<div><p class="res-k">'+tx(r.label)+'</p><p class="res-v">'+esc(r.to)+esc(r.unit)+'</p>'+
      '<div class="res-b" aria-hidden="true"><i style="--w:'+esc(r.to)+'%"></i><span>'+esc(r.max)+'</span></div>'+
      '<p class="res-s">'+tx(r.note)+(r.gain?' · <em>'+tx(r.gain)+'</em>':'')+'</p></div>'}).join('')+'</div>';
  h+='<p class="hq-l rv">회고</p>'+(S.retro?'<p class="op2-retro rv">'+tx(S.retro)+'</p>':'<p class="op2-tbd rv">회고 확정 전</p>');
  return '<header class="hd op2 op2-sum" id="op2-sum" aria-label="프로젝트 요약">'+h+'</header>';
}

/* ── 2장 프로젝트에서 나의 역할 ── */
function sheetMine(c,M){
  var T=c.mine||{},h='';
  h+='<header class="st-h"><h2 class="st-n rv">'+tx(T.title||'프로젝트에서 나의 역할')+'</h2></header>';
  (T.groups||[]).forEach(function(g){
    var items=g.items||[];if(!items.length)return;
    var text=g.kind==='text';
    /* 기획(글) 묶음 — 팀이 함께 한 일이라 카드 대신 얇은 목록으로 낮춘다. 순서는 맨 위(2026-12-26 사용자) */
    if(text){
      h+='<p class="hq-l rv">'+tx(g.tag)+(g.joint?' · 팀 공동 작업':'')+'</p><ul class="op2-list rv">'+items.map(function(it){
        return '<li><span class="op2-ln">'+tx(it.name)+'</span><span class="op2-lt">'+tx(it.line)+'</span>'+more(it.link)+'</li>'}).join('')+'</ul>';
      return;
    }
    /* 기획은 글 카드 넷(4칸), AI · 디자인은 그림 카드 — 하나뿐이면 한 줄 전체, 그림 없는 카드도 한 줄 전체 */
    /* cols:3 = 한 줄에 셋(2026-12-27 사용자 지정 AI 칸) — 그림 없는 카드도 한 칸 */
    var three=g.cols===3,grid=three?'op2-g3':'op2-g2';
    h+='<p class="hq-l rv">'+tx(g.tag)+'</p><div class="op2-g '+grid+'">'+items.map(function(it,i){
      var m=M[it.key],f=text?'':fig(m),full=!three&&(items.length===1||!f);
      return '<article class="tile op2-card'+(full?' op2-full':'')+' rv" style="--k:'+i+'">'+f+
        '<p class="tile-n">'+tx(it.name)+'</p><p class="tile-t">'+tx(it.line)+'</p>'+
        (it.joint?'<p class="op2-joint">공동 제작</p>':'')+more(it.link)+'</article>'}).join('')+'</div>';
  });
  return '<section class="hd op2 op2-two" id="op2-mine" aria-label="프로젝트에서 나의 역할">'+h+'</section>';
}

/* ── 넣기 ── */
function mount(c,M){
  var kc=document.querySelector('.kc'),s1=kc&&kc.querySelector('#s1');if(!s1||document.getElementById('op2-sum'))return;
  var late=!!window.__case;   /* case.js 가 이미 돌았으면 나타나기를 여기서 붙인다 */
  var old=kc.querySelector(':scope > .hd'),at=old||s1;
  var box=document.createElement('div');box.innerHTML=sheetSummary(c,M||{})+sheetMine(c,M||{});
  while(box.firstChild)kc.insertBefore(box.firstChild,at);
  document.documentElement.classList.add('op2-on');
  /* 01절 첫 블록의 눈썹이 장 이름과 같아(「프로젝트 요약」) 시안에서만 「프로젝트 정보」로 보인다 */
  var ey=s1.querySelector(':scope > .bk2 > .ey');if(ey&&ey.textContent.trim()==='프로젝트 요약')ey.textContent='프로젝트 정보';
  var mine=[].slice.call(document.querySelectorAll('.op2 .rv'));
  if(late){
    if(RM||!('IntersectionObserver' in window)){mine.forEach(function(e){e.classList.add('in','done')})}
    else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,k=+(getComputedStyle(el).getPropertyValue('--k')||0);
      el.classList.add('in');setTimeout(function(){el.classList.add('done')},420+k*40+60)})},{rootMargin:'0px 0px -8% 0px',threshold:.08});mine.forEach(function(e){io.observe(e)})}
  }
  /* 영상 — 누르면 재생 · 다시 누르면 멈춤 */
  [].forEach.call(document.querySelectorAll('.op2-vph'),function(w){var v=w.querySelector('video'),b=w.querySelector('.op2-play');
    b.addEventListener('click',function(){
      if(v.paused){v.preload='auto';var p=v.play();w.classList.add('is-playing');b.setAttribute('aria-label',(v.getAttribute('aria-label')||'영상')+' 멈춤');if(p&&p.catch)p.catch(function(){w.classList.remove('is-playing')})}
      else{v.pause();w.classList.remove('is-playing');b.setAttribute('aria-label',(v.getAttribute('aria-label')||'영상')+' 재생')}})});
  /* 기획안 보기 창 — 맨 위 「기획안 보기」 단추를 대신 누른다 */
  [].forEach.call(document.querySelectorAll('[data-op2-doc]'),function(b){b.addEventListener('click',function(){
    var real=document.querySelector('#project-docs [data-doc="'+b.getAttribute('data-op2-doc')+'"]');if(real)real.click()})});
  lb();
  window.__onepage2={late:late};
}

/* ── 크게 보기 — case.js 의 겹창 #lb 를 그대로 쓴다(겉모습 · 닫기 · 넘김 단추 · 점 · 이름 줄이 같다).
   case.js 의 손잡이는 자기 상태가 닫혀 있으면 아무 일도 하지 않아서, 여기서 열고 닫아도 겹치지 않는다.
   묶음은 장마다 하나. 페이지 잠금은 case.js 가 내놓은 __lock 을 쓴다 ── */
function lb(){
  var S={open:false,items:[],i:0},MOB=matchMedia('(max-width:640px)'),EO='cubic-bezier(.22,1,.36,1)';
  var el=function(){return document.getElementById('lb')},q=function(s){var e=el();return e&&e.querySelector(s)};
  var fit=function(iw,ih){var m=MOB.matches,px=m?12:72,pt=m?72:80,pb=m?104:112,W=innerWidth-px*2,H=innerHeight-pt-pb,s=Math.min(W/iw,H/ih,m?3:1.4),w=iw*s,h=ih*s;return {x:(innerWidth-w)/2,y:pt+(H-h)/2,w:w,h:h}};
  var fade=function(e,a,b,d){if(!e)return Promise.resolve();e.style.opacity=b;if(!RM&&e.animate)return e.animate([{opacity:a},{opacity:b}],{duration:d,easing:EO}).finished.catch(function(){});return Promise.resolve()};
  var pic=function(b){return b.querySelector('.lc-scr img')||b.querySelector('img')};
  function place(){var img=q('.lb-img'),im=pic(S.items[S.i]),T=fit(im.naturalWidth||1100,im.naturalHeight||619),st=img.style;st.left=T.x+'px';st.top=T.y+'px';st.width=T.w+'px';st.height=T.h+'px'}
  function show(){var n=S.items.length,i=S.i,im=pic(S.items[i]),img=q('.lb-img'),t=q('.lb-t'),ui=q('.lb-ui'),dots=q('.gal-dots'),prev=q('.lb-nav.prev'),next=q('.lb-nav.next');
    img.src=im.currentSrc||im.src;img.alt=im.alt;place();
    if(t)t.textContent=im.alt+(n>1?' · '+(i+1)+' / '+n:'');
    if(n>1)ui.removeAttribute('data-one');else ui.setAttribute('data-one','');
    if(dots)[].forEach.call(dots.children,function(d,k){d.setAttribute('aria-selected',k===i);d.tabIndex=k===i?0:-1});
    if(prev)prev.disabled=i===0;if(next)next.disabled=i===n-1}
  function bind(){var e=el();if(!e||e.dataset.op2)return;e.dataset.op2='1';
    q('.x').addEventListener('click',close);q('.lb-scrim').addEventListener('click',close);
    var prev=q('.lb-nav.prev'),next=q('.lb-nav.next');if(prev)prev.addEventListener('click',function(){go(S.i-1)});if(next)next.addEventListener('click',function(){go(S.i+1)});
    addEventListener('keydown',function(ev){if(!S.open)return;if(ev.key==='Escape')close();else if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();go(S.i+(ev.key==='ArrowRight'?1:-1))}});
    addEventListener('resize',function(){if(S.open)place()})}
  function open(b){var e=el();if(!e)return;bind();var g=b.closest('.op2');S.items=[].slice.call(g.querySelectorAll('[data-op2-lb]'));S.i=Math.max(0,S.items.indexOf(b));S.open=true;
    var dots=q('.gal-dots');if(dots){dots.innerHTML='';S.items.forEach(function(_,k){var d=document.createElement('button');d.type='button';d.setAttribute('role','tab');d.setAttribute('aria-label',(k+1)+'번째 이미지');d.addEventListener('click',function(){go(k)});dots.appendChild(d)})}
    e.classList.remove('closing');e.hidden=false;if(window.__lock)window.__lock(true);
    var img=q('.lb-img');img.style.transform='none';img.style.clipPath='inset(0px 0px 0px 0px round 18px)';show();
    fade(q('.lb-scrim'),0,1,280);fade(q('.lb-ui'),0,1,220);fade(img,0,1,280);q('.x').focus({preventScroll:true})}
  function close(){if(!S.open)return;S.open=false;var b=S.items[S.i],e=el(),img=q('.lb-img');if(window.__lock)window.__lock(false);b.focus({preventScroll:true});
    fade(q('.lb-ui'),1,0,120);fade(q('.lb-scrim'),1,0,280);fade(img,1,0,240).then(function(){if(S.open)return;e.hidden=true;['transform','clipPath','opacity'].forEach(function(p){img.style[p]=''});q('.lb-scrim').style.opacity='';q('.lb-ui').style.opacity='';img.removeAttribute('src')})}
  function go(n){if(!S.open||n<0||n>=S.items.length||n===S.i)return;S.i=n;show();fade(q('.lb-img'),0,1,240)}
  [].forEach.call(document.querySelectorAll('.op2 [data-op2-lb]'),function(b){b.addEventListener('click',function(){open(b)})});
}

var got=null;
data.then(function(r){got=r;if(!r[0]){console.warn('[onepage2] 글 자료가 없습니다: '+id);return}tryMount()});
function tryMount(){if(got&&got[0]&&document.querySelector('.kc #s1'))mount(got[0],got[1]||{})}
var host=document.getElementById('detail-sections');
if(host)new MutationObserver(function(){tryMount()}).observe(host,{childList:true});
tryMount();

})();
