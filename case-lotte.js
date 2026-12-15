/* ── 롯데시네마 상세 공통 동작 ──
   부품마다 LC.parts.<이름> = function(el){…} 를 등록하면, 본문이 그려진 뒤
   [data-lc="<이름>"] 요소마다 한 번씩 부른다. 결과 보기 창은 [data-lc-ov] 단추가 연다. */
(function(){
  var LC=window.LC=window.LC||{parts:{}};
  LC.reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 화면에 들어오면 한 번 부름 */
  LC.seen=function(el,fn,th){if(!('IntersectionObserver' in window)){fn();return;}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();fn();}});},{threshold:th||.3});io.observe(el);};
  /* 결과 보기 창 */
  var ov=null;
  function ovClose(){if(!ov)return;ov.classList.remove('on');document.documentElement.classList.remove('lc-ovopen');setTimeout(function(){if(!ov.classList.contains('on'))ov.querySelector('iframe').src='about:blank';},300);}
  LC.open=function(src,t,m){
    if(!ov){ov=document.createElement('div');ov.className='lc-ov';ov.innerHTML='<div class="lc-ov-d" role="dialog" aria-modal="true"><div class="lc-ov-h"><p class="lc-ov-t"></p><a class="lc-ov-a" target="_blank" rel="noopener">새 창으로 열기 ↗</a><button class="lc-ov-x" type="button" aria-label="닫기">×</button></div><iframe class="lc-ov-f" title=""></iframe></div>';document.body.appendChild(ov);
      ov.addEventListener('click',function(e){if(e.target===ov)ovClose();});ov.querySelector('.lc-ov-x').addEventListener('click',ovClose);addEventListener('keydown',function(e){if(e.key==='Escape')ovClose();});}
    ov.querySelector('.lc-ov-t').innerHTML=t+(m?'<small>'+m+'</small>':'');ov.querySelector('.lc-ov-a').href=src.replace(/[?&]embed\b/,'');
    var f=ov.querySelector('iframe');f.title=t;f.src=src;ov.classList.add('on');document.documentElement.classList.add('lc-ovopen');ov.querySelector('.lc-ov-x').focus();};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lc-ov]');if(!b)return;e.preventDefault();LC.open(b.getAttribute('data-lc-ov'),b.getAttribute('data-t')||b.textContent.trim(),b.getAttribute('data-m')||'');});
  /* 본문이 들어오면 부품을 깨운다 */
  function boot(){var els=document.querySelectorAll('.kc [data-lc]');if(!els.length)return false;
    [].forEach.call(els,function(el){var f=LC.parts[el.getAttribute('data-lc')];if(f&&!el.__lc){el.__lc=1;try{f(el);}catch(err){console.error('LC part',el.getAttribute('data-lc'),err);}}});return true;}
  LC.boot=boot;
  /* 부품 등록(이 파일 뒤에 이어 붙음)이 끝난 다음 틱부터 찾는다 */
  function wait(n){if(boot()||n>200)return;setTimeout(function(){wait(n+1);},50);}
  setTimeout(function(){wait(0);},0);
})();

/* ▼ news */
/* ── 오프닝 영상 ── 자동 재생 없음. 가운데 단추를 누르면 소리와 함께 재생, 그 뒤로는 기본 조작 막대를 쓴다 */
LC.parts['news']=function(el){
  var w=el.querySelector('.lc-news-v'),v=el.querySelector('.lc-news-vid'),b=el.querySelector('.lc-news-p');
  v.removeAttribute('controls');
  /* 뉴스용 첫 장면이 아직 없으면 원본 오프닝 첫 장면으로 */
  var t=new Image();t.onerror=function(){v.setAttribute('poster','lc/opening_poster.jpg');};t.src=v.getAttribute('poster');
  b.addEventListener('click',function(){w.classList.add('is-play');v.setAttribute('controls','');v.muted=false;
    var p=v.play();if(p&&p.catch)p.catch(function(){});v.focus();});
  v.addEventListener('ended',function(){v.removeAttribute('controls');w.classList.remove('is-play');try{v.currentTime=0;}catch(e){}v.load();});
};

/* ▼ hook */
/* ── 문제를 보는 관점 (원본 HA · s3) ── 화면에 들어오면 한 번 재생. 끝나면 '다시 보기'. 움직임 줄이기는 끝난 모습 바로 */
LC.parts['hook']=function(el){
  var s=el.querySelector('.lc-hook-s'),v=el.querySelector('.lc-hook-v'),r=el.querySelector('.lc-hook-r'),T=[];
  function end(){s.classList.remove('is-on');s.classList.add('is-end','is-done');try{v.pause();}catch(e){}}
  if(LC.reduce){end();r.hidden=true;return;}
  function play(){while(T.length)clearTimeout(T.pop());
    s.classList.remove('is-on','is-end','is-done');void s.offsetWidth;
    if(v.getAttribute('data-src')){v.src=v.getAttribute('data-src');v.removeAttribute('data-src');}
    try{v.currentTime=0;}catch(e){}var p=v.play();if(p&&p.catch)p.catch(function(){});
    s.classList.add('is-on');
    T.push(setTimeout(function(){try{v.pause();}catch(e){}},3600));      /* 빛이 다 덮은 뒤 영상 멈춤 */
    T.push(setTimeout(function(){s.classList.add('is-done');},5000));}
  r.addEventListener('click',play);
  LC.seen(s,play,.5);
};

/* ▼ research */
/* 사용자 리서치 — 사진 벽은 화면에 보일 때만 흐른다 */
LC.parts['research']=function(el){
  if(LC.reduce||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(es){es.forEach(function(e){el.classList.toggle('on',e.isIntersecting);});},{threshold:0}).observe(el.querySelector('.lc-research-w'));
};

/* ▼ quotes */
/* 현장에서 들은 말 — 말풍선마다 화면에 들어오면 한 번 떠오르고, 결론 문장은 줄마다 올라온다 */
LC.parts['quotes']=function(el){
  if(LC.reduce||!('IntersectionObserver' in window))return;
  el.classList.add('lc-quotes-a');
  [].forEach.call(el.querySelectorAll('.lc-quotes-b,.lc-quotes-k'),function(b){LC.seen(b,function(){b.classList.add('on');},.35);});
};

/* ▼ ut1 */
/* 1차 사용성 테스트 — 화면에 들어오면 폰이 떠오르고, 녹화는 보이는 동안만 무음 반복 재생 */
LC.parts['ut1']=function(el){
  var st=el.querySelector('.lc-ut1-s'),vs=[].slice.call(el.querySelectorAll('video[data-lz]'));
  function load(){vs.forEach(function(v){if(v.getAttribute('data-lz')){v.src=v.getAttribute('data-lz');v.removeAttribute('data-lz');v.preload='auto';}});}
  if(!('IntersectionObserver' in window)){load();return;}
  if(!LC.reduce){el.classList.add('lc-ut1-a');LC.seen(st,function(){el.classList.add('on');},.25);}
  new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){load();if(!LC.reduce)vs.forEach(function(v){var p=v.play();if(p&&p.catch)p.catch(function(){});});}
    else vs.forEach(function(v){v.pause();});
  });},{rootMargin:'200px 0px',threshold:0}).observe(st);
};

/* ▼ result1 */
/* 1차 결과 특이사항(원본 #sdi · DI 컨트롤러) — 데이터는 원본 그대로.
   숫자는 1차 결과 페이지(results-asis.html, 휴대폰 참여 19명)와 같은 기준 */
LC.parts.result1=function(el){
  var COLS=['영화 찾기','상영 확인','스페셜관 비교','상영 시간 비교','좌석 선택'];
  var ROWS=[
   ['성공률',['76%','11%','6%','83%','37%']],
   ['미션 시간',['40초','53초','48초','19초','41초']],
   ['누른 횟수 / 최단',['29|7','32.5|10','65|26','6|4','41|12']],
   ['같은 경로로 끝낸 사람',['4|15명','1|6명','1|2명','4|16명','6|10명']],
   ['멈춤',['1.0회','2.3회','1.8회','1.2회','1.7회']],
   ['되돌림',['0.5회','0.9회','2.7회','0.2회','1.6회']],
   ['헛누름',['5.6회','2.8회','26.2회','2.4회','9.7회']],
   ['체감 쉬움',['2.4|5','2.8|5','3.5|5','4.0|5','4.6|5']],
   ['의견 · 포기 사유',['검색 못 찾음 7명','영화관 위치 모름 6명','차이 비교 어려움 4명','번갈아 보기 편함 3명','대안 찾는 법 모름 2명']]
  ];
  /* 제목 자리: 1차(As-Is) 사용성 테스트 웹의 미션 한 줄 시나리오 */
  var SUM={1:'‘숀 더 쉽’을 찾아 선택해 주세요.',2:'잠실 근처 영화관 두 곳에서 ‘숀 더 쉽’이 상영하는지 확인해 주세요.',3:'고른 영화관들의 스페셜관 정보를 확인하고 비교해 주세요.',4:'두 영화관 중 토요일 20-24시에 상영회차가 더 많은 곳을 찾고, 마음에 드는 회차를 선택해 주세요.',5:'두 사람이 나란히 앉을 수 있는 자리를 찾아 주세요. 자리가 없으면 인원, 영화, 시간은 그대로 두고 앉을 수 있는 다른 영화관이나 회차를 찾아 주세요.'};
  /* 특이사항 네 개(원본 INS.length=4 — 다섯째 ‘상영 시간 비교’ 잘 된 예는 원본에서도 뺌) */
  var INS=[
   {m:'01 영화 찾기',t:'성공률은 높지만 찾는 데 오래 걸림',e:'검색 아이콘이 없어 영화 목록을 넘기며 찾음',on:[[0,0],[1,0],[2,0],[7,0],[8,0]],
    ph:{img:'s1',r:[[276,58,100,36],[8,498,378,190]],p:['검색 아이콘이 없음','포스터를 눌러도 예매로 바로 넘어가지 않음']}},
   {m:'02 상영 확인 · 03 스페셜관 비교',t:'지점명 · 관 이름을 알아야만 고를 수 있음',e:'‘잠실’ 대신 ‘월드타워’, ‘넓은 화면’ 대신 ‘수퍼플렉스’를 알아야 선택 가능',on:[[0,1],[0,2]],soft:[[0,0],[0,3]],
    ph:{img:'s2',r:[[14,160,110,46],[12,450,180,36]],p:['영화관 칸을 열어야 바뀜','원하는 지역의 지점명을 알아야 예매가 가능']}},
   {m:'03 스페셜관 비교',t:'비교 정보를 찾아 여러 화면을 오감',e:'스페셜관 설명이 홈 사이드 메뉴에만 있어 예매 중에 찾지 못함',on:[[3,2],[5,2],[6,2]],
    ph:{img:'s3m',r:[[278,218,104,72]],p:['스페셜관의 설명이 사이드 메뉴에만 있음']}},
   {m:'05 좌석 선택',t:'영화관을 바꾸면 고른 조건을 처음부터 다시 고름',e:'자리가 없을 때 다른 회차 · 영화관으로 넘어갈 방법이 없음',on:[[0,4],[7,4],[8,4]],
    ph:{img:'s5',r:[[36,304,322,96],[10,552,372,244]],p:['좌석이 작고 촘촘함','고른 뒤 끝났는지 알 수 없음']}}
  ];
  var R=LC.reduce,$=function(s){return el.querySelector(s);};
  var hd=$('.lc-result1-h'),tw=$('.lc-result1-tw'),ib=$('.lc-result1-ib'),tabs=$('.lc-result1-tabs'),scr=$('.lc-result1-scr'),ov=$('.lc-result1-ov'),
      co=$('.lc-result1-co'),rt=$('.lc-result1-r'),pw=$('.lc-result1-pw'),sr=$('.lc-result1-sr'),pv=$('.lc-result1-pv'),nx=$('.lc-result1-nx');
  function nums(x){return x.m.match(/\d\d/g).map(function(d){return +d;});}
  /* 표 */
  function cell(v){var p=v.split('|');return p.length>1?p[0]+'<small> / '+p[1]+'</small>':v;}
  tw.innerHTML='<table class="lc-result1-tb"><thead><tr><th scope="col">항목</th>'+COLS.map(function(c,i){return '<th scope="col" data-c="'+i+'"><i>0'+(i+1)+'</i>'+c+'</th>';}).join('')+'</tr></thead><tbody>'+
    ROWS.map(function(r,ri){return '<tr><th scope="row" class="rh">'+r[0]+'</th>'+r[1].map(function(v,ci){return '<td data-r="'+ri+'" data-c="'+ci+'"'+(ri===8?' class="op"':'')+'>'+cell(v)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table>';
  var tb=tw.firstChild;
  function mark(x){
    tb.classList.toggle('focus',!!x);
    var has=function(a,r,c){return (a||[]).some(function(q){return q[0]===r&&q[1]===c;});};
    [].forEach.call(tb.querySelectorAll('td[data-r]'),function(td){var r=+td.dataset.r,c=+td.dataset.c;td.classList.toggle('on',!!x&&has(x.on,r,c));td.classList.toggle('soft',!!x&&has(x.soft,r,c));});
    var rows={},cols={};if(x){x.on.concat(x.soft||[]).forEach(function(q){rows[q[0]]=1;});x.on.forEach(function(q){cols[q[1]]=1;});}
    [].forEach.call(tb.querySelectorAll('th.rh'),function(th,i){th.classList.toggle('lit',!!rows[i]);});
    [].forEach.call(tb.querySelectorAll('th[data-c]'),function(th){th.classList.toggle('lit',!!cols[+th.dataset.c]);});}
  /* 탭 */
  tabs.innerHTML=INS.map(function(x,i){return '<button type="button" role="tab" aria-selected="false" tabindex="-1">특이사항 '+(i+1)+'</button>';}).join('');
  var tbs=[].slice.call(tabs.children);
  INS.forEach(function(x){var im=new Image();im.src='lc/tp/'+x.ph.img+'.jpg';});
  /* 폰 화면: 새 장은 오른쪽(뒤로 갈 땐 왼쪽)에서 밀려 들어오고 앞 장은 반대쪽으로 25% 밀리며 어두워짐. 상태 표시줄은 제자리 */
  var cur=null,k=-1,tms=[];
  function layer(P){var d=document.createElement('div');d.className='lc-result1-ly';d.innerHTML='<img alt="">';d.firstChild.src='lc/tp/'+P.img+'.jpg';d.dataset.img=P.img;scr.insertBefore(d,ov);return d;}
  function bar(P,fade){var b=document.createElement('div');b.className='lc-result1-sb';b.innerHTML='<img alt="">';b.firstChild.src='lc/tp/'+P.img+'.jpg';
    [].forEach.call(scr.querySelectorAll('.lc-result1-sb'),function(o){if(fade)tms.push(setTimeout(function(){if(o.parentNode)o.remove();},350));else o.remove();});
    if(fade){b.style.opacity=0;scr.insertBefore(b,ov);void b.offsetWidth;b.style.opacity=1;}else scr.insertBefore(b,ov);}
  function screen(P,alt,dir,instant){
    if(cur&&cur.dataset.img===P.img)return;
    var old=cur,nw=layer(P);nw.firstChild.alt=alt;cur=nw;
    [].forEach.call(scr.querySelectorAll('.lc-result1-ly'),function(l){if(l!==nw&&l!==old)l.remove();});
    bar(P,!(instant||!old));
    if(instant||!old){if(old)old.remove();return;}
    nw.style.transform='translateX('+(dir*100)+'%)';void nw.offsetWidth;
    nw.classList.add('mv');old.classList.add('mv');
    nw.style.transform='translateX(0)';old.style.transform='translateX('+(-dir*25)+'%)';old.style.filter='brightness(.7)';
    tms.push(setTimeout(function(){if(old.parentNode)old.remove();nw.classList.remove('mv');},700));}
  /* 문제 지점: 화면 안 빨간 상자 → 선이 폰 밖으로 나가 설명 글 */
  /* 어둡게 덮기: 화면 전체에서 상자 자리만 뚫은 path(evenodd) — SVG mask 는 안 그려지는 경우가 있어 쓰지 않는다 */
  function rr(r,q){var x=r[0],y=r[1],w=r[2],h=r[3],a='A'+q+' '+q+' 0 0 1 ';
    return 'M'+(x+q)+' '+y+'H'+(x+w-q)+a+(x+w)+' '+(y+q)+'V'+(y+h-q)+a+(x+w-q)+' '+(y+h)+'H'+(x+q)+a+x+' '+(y+h-q)+'V'+(y+q)+a+(x+q)+' '+y+'Z';}
  var lastP=null;
  function marks(P){lastP=P;
    ov.innerHTML='<path class="dim" fill-rule="evenodd" d="M0 0H390V845H0Z'+P.r.map(function(r){return rr(r,8);}).join('')+'"/>';
    var W=rt.clientWidth,H=rt.clientHeight,px=pw.offsetLeft,py=pw.offsetTop,PW=pw.offsetWidth,PH=pw.offsetHeight;
    var SX=px+PW*.05333,SY=py+PH*.025,KX=PW*.89333/390,KY=PH*.95/845,cx=px+PW+Math.max(20,Math.min(36,(W-px-PW)*.2)),cw=Math.max(60,W-cx);
    /* 설명 글을 먼저 놓고 높이를 재서, 겹치지 않게 벌린다 */
    co.innerHTML='';var ps=P.p.map(function(t){var p=document.createElement('p');p.className='lc-result1-cl';p.style.left=cx+'px';p.style.width=cw+'px';p.textContent=t;co.appendChild(p);return p;});
    var L=P.r.map(function(r,i){return {i:i,y:SY+(r[1]+r[3]/2)*KY,h:ps[i].offsetHeight};}).sort(function(a,b){return a.y-b.y;});
    for(var j=1;j<L.length;j++){var g=(L[j-1].h+L[j].h)/2+16;if(L[j].y-L[j-1].y<g)L[j].y=L[j-1].y+g;}
    var over=L.length?L[L.length-1].y+L[L.length-1].h/2-H:0;if(over>0)L.forEach(function(o){o.y-=over;});
    var ly=[];L.forEach(function(o){ly[o.i]=o.y;});
    var svg='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'">',x1=px+PW+6,xd=cx-10;
    P.r.forEach(function(r,i){var x=SX+r[0]*KX,yy=SY+r[1]*KY,w=r[2]*KX,h=r[3]*KY,x0=x+w,cy=yy+h/2,y=ly[i],dy=Math.abs(y-cy);
      svg+='<g><rect class="bx" x="'+x.toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+(8*KX).toFixed(1)+'"/>'+
        '<path class="ld" pathLength="1" d="M'+x0.toFixed(1)+' '+cy.toFixed(1)+'H'+x1.toFixed(1)+(dy>1?'L'+(x1+Math.min(14,dy,xd-x1-4)).toFixed(1)+' '+y.toFixed(1):'')+'H'+xd.toFixed(1)+'"/>'+
        '<circle class="dt" cx="'+xd.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3"/></g>';
      ps[i].style.top=y+'px';});
    co.insertAdjacentHTML('afterbegin',svg+'</svg>');}
  function pin(j,on){var g=co.querySelectorAll('g')[j],t=co.querySelectorAll('.lc-result1-cl')[j];if(g)g.classList.toggle('in',on);if(t)t.classList.toggle('in',on);}
  function set(n,instant){
    if(n<0||n>=INS.length)return;
    var dir=n>=k?1:-1;k=n;tms.forEach(clearTimeout);tms=[];var x=INS[n],P=x.ph;instant=instant||R;
    mark(x);
    tbs.forEach(function(b,i){b.setAttribute('aria-selected',i===n?'true':'false');b.tabIndex=i===n?0:-1;});
    pv.disabled=n===0;nx.disabled=n===INS.length-1;
    var hT=nums(x).map(function(d){return '<span><i>T'+d+'</i>'+SUM[d]+'</span>';}).join('');
    if(instant||!hd.innerHTML)hd.innerHTML=hT;else if(hd.innerHTML!==hT){hd.classList.add('swp');tms.push(setTimeout(function(){hd.innerHTML=hT;hd.classList.remove('swp');},220));}
    ib.innerHTML='<h4 class="lc-result1-up"><span>'+nums(x).map(function(d){return 'T'+d;}).join(' · ')+'</span>'+x.t+'</h4><p class="lc-result1-up" style="animation-delay:.12s">'+x.e+'</p>';
    ib.setAttribute('aria-label','특이사항 '+(n+1));
    sr.innerHTML=P.p.map(function(t){return '<li>'+t+'</li>';}).join('');
    var alt=x.m.replace(/\d\d /g,'')+' 화면';
    if(instant){el.classList.add('pnt');screen(P,alt,dir,true);marks(P);scr.classList.add('show');P.r.forEach(function(r,j){pin(j,true);});void el.offsetWidth;el.classList.remove('pnt');return;}
    scr.classList.remove('show');[].forEach.call(co.querySelectorAll('g,.lc-result1-cl'),function(e){e.classList.remove('in');});
    var same=cur&&cur.dataset.img===P.img;
    screen(P,alt,dir,false);
    tms.push(setTimeout(function(){marks(P);},same?0:480));
    tms.push(setTimeout(function(){scr.classList.add('show');},same?60:520));
    P.r.forEach(function(r,j){tms.push(setTimeout(function(){pin(j,true);},(same?200:640)+j*360));});}
  tbs.forEach(function(b,i){b.addEventListener('click',function(){if(i!==k)set(i);});});
  tabs.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();var n=Math.max(0,Math.min(INS.length-1,k+d));if(n!==k){set(n);tbs[n].focus();}});
  pv.addEventListener('click',function(){set(k-1);});
  nx.addEventListener('click',function(){set(k+1);});
  /* 처음: 특이사항 1 의 화면만 깔고, 화면에 들어오면 표 짚기 · 상자 · 설명이 차례로 */
  screen(INS[0].ph,'영화 찾기 화면',1,true);
  hd.innerHTML=nums(INS[0]).map(function(d){return '<span><i>T'+d+'</i>'+SUM[d]+'</span>';}).join('');
  if(R)set(0,true);else LC.seen(el.querySelector('.lc-result1-g'),function(){if(k<0)set(0);},.35);
  /* 폭이 바뀌면 설명 선을 다시 긋는다 */
  var rz;if('ResizeObserver' in window)new ResizeObserver(function(){clearTimeout(rz);rz=setTimeout(function(){if(lastP&&k>=0){marks(lastP);lastP.r.forEach(function(r,j){pin(j,true);});}},120);}).observe(rt);
};

/* ▼ goal */
/* 프로젝트 목표(원본 #sgl · GL) — 1920×1080 무대를 상자 폭에 맞춰 덮어 그리고(cover), 화면에 들어오면 불을 켠다 */
LC.parts.goal=function(el){
  var sc=el.querySelector('.lc-goal-sc'),st=el.querySelector('.lc-goal-st');
  function fit(){var w=sc.clientWidth,h=sc.clientHeight;if(!w||!h)return;var k=Math.max(w/1920,h/1080);
    st.style.transform='translate('+((w-1920*k)/2).toFixed(1)+'px,'+((h-1080*k)/2).toFixed(1)+'px) scale('+k.toFixed(4)+')';}
  fit();if('ResizeObserver' in window)new ResizeObserver(fit).observe(sc);else addEventListener('resize',fit);
  if(LC.reduce){sc.classList.add('pnt','mg');return;}
  LC.seen(sc,function(){sc.classList.add('mg');},.45);
};

/* ▼ bench */
/* 벤치마킹(원본 #sbm BM 컨트롤러) — 개선한 화면 일곱의 돌림판(car)과 화면마다 누르는 순서 재생(SQ)을 옮김.
   원본: Enter 로 한 장씩 → 여기서는 이전 · 다음 단추, 일곱 칸 표시, 옆 화면 누르기, ← → 키, 밀기.
   SQ[i] = [[먼저 덮어 둘 화면들], [[누르는 x, y] … (390×845 기준)]] — 원본 값 그대로 */
LC.parts['bench']=function(el){
  var car=el.querySelector('.lc-bench-car');if(!car)return;
  var SQ=[[['a1_chip','a2_info'],[[351,355],[310,296]]],[['b1_seat'],[[333,575]]],[['e2_home_sp'],[[157,131]]],[['e2_home_sp'],[[170,216]]],[['a1_chip'],[[65,183]]],[['g4_pick'],[[342,218]]],[['b1_seat'],[[140,575]]]];
  var pcs=[].slice.call(car.querySelectorAll('.lc-bench-tc')),caps=[].slice.call(car.querySelectorAll('.lc-bench-cap>div')),
      dots=[].slice.call(car.querySelectorAll('.lc-bench-dots button')),stage=car.querySelector('.lc-bench-stage'),
      gb=car.querySelector('.lc-bench-g b'),gn=car.querySelector('.lc-bench-g em'),
      pv=car.querySelector('.lc-bench-prev'),nx=car.querySelector('.lc-bench-next'),
      N=pcs.length,k=0,live=false,first=true,sw=false;
  var ST=pcs.map(function(c,i){var sr=c.querySelector('.lc-scr'),sv=sr.querySelector('svg'),s={t:[],im:[]};
    SQ[i][0].forEach(function(n){var im=document.createElement('img');im.className='sq';im.alt='';im.src='lc/di/tb/'+n+'.png';sr.insertBefore(im,sv);s.im.push(im);});
    s.tp=document.createElement('i');s.tp.className='lc-bench-tap';sr.appendChild(s.tp);return s;});
  /* 돌림판 자리: 원본 1920 무대의 폰 폭 340 · 간격 300 · 바깥 밀기 90 을 폰 폭 비율로 */
  function place(){var W=pcs[0].offsetWidth||300;pcs.forEach(function(c,i){var d=i-k,ad=Math.abs(d);
    c.style.setProperty('--tx',(d*W*.882+(d?(d>0?1:-1)*W*.265:0))+'px');c.style.setProperty('--sc',d?.74:1);
    c.style.setProperty('--op',ad>2?0:(d?(ad>1?.3:.55):1));c.classList.toggle('cur',d===0);c.setAttribute('aria-hidden',d?'true':'false');});}
  function rst(i,done){var s=ST[i];s.t.forEach(clearTimeout);s.t=[];pcs[i].classList.toggle('sd',!!done);s.tp.classList.remove('go');s.im.forEach(function(m){m.classList.remove('on');});}
  function play(i){rst(i);if(LC.reduce){rst(i,true);return;}
    var s=ST[i],n=SQ[i][1].length,t=first?1300:600;first=false;s.im[0].classList.add('on');
    for(var j=0;j<n;j++){(function(j,t0){
      s.t.push(setTimeout(function(){var p=SQ[i][1][j];s.tp.style.left=p[0]/3.9+'%';s.tp.style.top=p[1]/8.45+'%';s.tp.classList.remove('go');void s.tp.offsetWidth;s.tp.classList.add('go');},t0));
      s.t.push(setTimeout(function(){s.im.forEach(function(m,q){m.classList.toggle('on',j+1<n&&q<=j+1);});},t0+220));})(j,t);t+=600;}
    s.t.push(setTimeout(function(){pcs[i].classList.add('sd');},t-300));}
  function set(n){n=Math.max(0,Math.min(N-1,n));var was=k;k=n;place();
    caps.forEach(function(c,i){c.classList.toggle('cur',i===k);});
    dots.forEach(function(b,i){b.classList.toggle('cur',i===k);b.setAttribute('aria-selected',i===k?'true':'false');});
    gb.textContent=caps[k].getAttribute('data-g');gn.textContent=(k<9?'0':'')+(k+1);
    pv.disabled=k===0;nx.disabled=k===N-1;
    pcs.forEach(function(c,i){if(i!==k)rst(i);});
    if(live&&(was!==k||!pcs[k].classList.contains('sd')))play(k);}
  pcs.forEach(function(c,i){c.addEventListener('click',function(){if(sw)return;if(i!==k)set(i);else if(live)play(i);});});
  dots.forEach(function(b,i){b.addEventListener('click',function(){set(i);});});
  pv.addEventListener('click',function(){set(k-1);});nx.addEventListener('click',function(){set(k+1);});
  car.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();set(k-1);}else if(e.key==='ArrowRight'){e.preventDefault();set(k+1);}});
  /* 밀어서 넘기기 */
  var x0=null,y0=0;stage.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY;});
  stage.addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){sw=true;setTimeout(function(){sw=false;},50);set(k+(dx<0?1:-1));}});
  stage.addEventListener('pointercancel',function(){x0=null;});
  /* 창 크기가 바뀌면 움직임 없이 자리만 다시 잡음 */
  function relayout(){var on=car.classList.contains('on');car.classList.remove('on');place();void car.offsetWidth;if(on)car.classList.add('on');}
  if('ResizeObserver' in window)new ResizeObserver(relayout).observe(stage);else addEventListener('resize',relayout);
  set(0);
  /* 화면에 들어오면 움직임을 켜고 첫 화면 순서 재생 */
  LC.seen(car,function(){live=true;requestAnimationFrame(function(){car.classList.add('on');});play(k);},.4);
};

/* ▼ ut2 */
/* 2 · 3차 사용성 테스트(ut2 · ut3 같이 씀) — 화면에 들어오면 폰이 떠오르고, 녹화는 보이는 동안만 무음 반복 재생 */
LC.parts['ut2']=function(el){
  var st=el.querySelector('.lc-uv-s'),vs=[].slice.call(el.querySelectorAll('video[data-lz]'));
  function load(){vs.forEach(function(v){if(v.getAttribute('data-lz')){v.src=v.getAttribute('data-lz');v.removeAttribute('data-lz');v.preload=LC.reduce?'metadata':'auto';}});}
  if(!('IntersectionObserver' in window)){load();return;}
  if(!LC.reduce){el.classList.add('lc-uv-a');LC.seen(st,function(){el.classList.add('on');},.25);}
  new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){load();if(!LC.reduce)vs.forEach(function(v){var p=v.play();if(p&&p.catch)p.catch(function(){});});}
    else vs.forEach(function(v){v.pause();});
  });},{rootMargin:'200px 0px',threshold:0}).observe(st);
};

/* ▼ result2 */
/* 2 · 3차 사용성 테스트 결과 공통 틀(result2 · result3 같이 씀) — 원본 #sr2 · #sr3(#sdi 와 같은 동작).
   왼쪽 항목별 결과 표 + 인사이트 상자, 오른쪽 폰 화면(설명 상자 · 짚는 선 · 설명).
   원본은 Enter 로 인사이트를 넘김 → 여기서는 탭과 이전 · 다음 단추. 화면에 들어오면 인사이트 1 이 그려진다 */
LC.vr=function(el,D){
  var q=function(s){return el.querySelector(s);};
  var tw=q('.lc-vr-tw'),scr=q('.lc-vr-scr'),ov=q('.lc-vr-ov'),co=q('.lc-vr-co'),ph=q('.lc-vr-pw .lc-ph'),hd=q('.lc-vr-h'),ib=q('.lc-vr-ib'),tabs=q('.lc-vr-tabs'),sr=q('.lc-vr-sr'),pv=q('.lc-vr-pv'),nx=q('.lc-vr-nx');
  var INS=D.ins||[],uid='lcvr'+(LC.vrN=(LC.vrN||0)+1);
  function cell(v){var p=v.split('|');return p.length>1?p[0]+'<small> / '+p[1]+'</small>':v;}
  function two(v,o){return cell(v)+(o?'<em>'+D.cmp+' '+cell(o)+'</em>':'');}
  tw.innerHTML='<table class="lc-vr-tb"><thead><tr><th scope="col">항목</th>'+D.cols.map(function(c,i){return '<th scope="col" data-c="'+i+'"><i>0'+(i+1)+'</i>'+c+'</th>';}).join('')+'</tr></thead><tbody>'+
    D.rows.map(function(r,ri){return '<tr><th scope="row" class="rh">'+r[0]+'</th>'+r[1].map(function(v,ci){return '<td data-r="'+ri+'" data-c="'+ci+'"'+(ri===D.rows.length-1?' class="op"':'')+'>'+two(v,r[2][ci])+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table>';
  var tb=tw.firstChild;
  function mark(x){var on=x&&x.on&&x.on.length;tb.classList.toggle('focus',!!on);var has=function(a,r,c){return (a||[]).some(function(p){return p[0]===r&&p[1]===c;});};
    [].forEach.call(tb.querySelectorAll('td[data-r]'),function(td){var r=+td.dataset.r,c=+td.dataset.c;td.classList.toggle('on',!!on&&has(x.on,r,c));td.classList.toggle('soft',!!on&&has(x.soft,r,c));});
    var rows={},cols={};(on?x.on.concat(x.soft||[]):[]).forEach(function(p){rows[p[0]]=1;});(on?x.on:[]).forEach(function(p){cols[p[1]]=1;});
    [].forEach.call(tb.querySelectorAll('th.rh'),function(t,i){t.classList.toggle('lit',!!rows[i]);});
    [].forEach.call(tb.querySelectorAll('th[data-c]'),function(t){t.classList.toggle('lit',!!cols[+t.dataset.c]);});}
  /* 폰 화면: 그림 두 장을 겹쳐 바꿈 */
  var cur=null,tms=[];
  function img(src,instant){if(cur&&cur.getAttribute('data-s')===src)return;var im=new Image();im.className='lc-vr-im';im.alt='';im.setAttribute('data-s',src);im.src=src;scr.insertBefore(im,ov);
    var old=cur;cur=im;if(instant||LC.reduce){im.classList.add('on');if(old)old.remove();return;}
    var go=function(){requestAnimationFrame(function(){im.classList.add('on');});tms.push(setTimeout(function(){if(old&&old.parentNode)old.remove();},420));};
    if(im.complete)go();else{im.onload=go;im.onerror=go;}}
  /* 어둡게 덮고 상자 자리만 뚫음(mask 대신 evenodd path) */
  function hole(r){var x=r[0],y=r[1],w=r[2],h=r[3],k=Math.min(8,w/2,h/2);return 'M'+(x+k)+' '+y+'H'+(x+w-k)+'A'+k+' '+k+' 0 0 1 '+(x+w)+' '+(y+k)+'V'+(y+h-k)+'A'+k+' '+k+' 0 0 1 '+(x+w-k)+' '+(y+h)+'H'+(x+k)+'A'+k+' '+k+' 0 0 1 '+x+' '+(y+h-k)+'V'+(y+k)+'A'+k+' '+k+' 0 0 1 '+(x+k)+' '+y+'Z';}
  function rc(r,x){return '<rect x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" rx="8"'+x+'/>';}
  function marks(P){
    if(!P){ov.innerHTML='<rect class="dim" width="390" height="845"/>';co.innerHTML='';return;}
    if(!P.r.length){ov.innerHTML='';co.innerHTML='';return;}
    ov.innerHTML='<path class="dim" fill-rule="evenodd" d="M0 0H390V845H0Z'+P.r.map(hole).join('')+'"/>'+P.r.map(function(r){return rc(r,' class="box"');}).join('');
    var PW=ph.offsetWidth,PH=ph.offsetHeight,SX=PW*.05333,SY=PH*.025,KX=PW*.89333/390,KY=PH*.95/845,gap=Math.max(46,PH*.1),X1=PW+12,X2=PW+28;
    var L=P.r.map(function(r,i){return {i:i,y:SY+(r[1]+r[3]/2)*KY};}).sort(function(a,b){return a.y-b.y;});
    for(var j=1;j<L.length;j++)if(L[j].y-L[j-1].y<gap)L[j].y=L[j-1].y+gap;
    var over=L.length?L[L.length-1].y-(PH-30):0;if(over>0)L.forEach(function(o){o.y-=over;});
    var ly=[];L.forEach(function(o){ly[o.i]=o.y;});
    var svg='<svg aria-hidden="true">',tx='';
    P.r.forEach(function(r,i){var x0=SX+(r[0]+r[2])*KX,cy=SY+(r[1]+r[3]/2)*KY,y=ly[i];
      svg+='<g><path class="lc-vr-ld" pathLength="1" d="M'+x0.toFixed(1)+' '+cy.toFixed(1)+'H'+X1.toFixed(1)+(Math.abs(y-cy)>1?'L'+(X1+Math.min(14,Math.abs(y-cy))).toFixed(1)+' '+y.toFixed(1):'')+'H'+X2.toFixed(1)+'"/><circle class="lc-vr-dt" cx="'+X2.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3"/></g>';
      tx+='<p class="lc-vr-cl" style="top:'+y.toFixed(1)+'px">'+P.p[i]+'</p>';});
    co.innerHTML=svg+'</svg>'+tx;}
  function pins(instant){var g=co.querySelectorAll('g'),t=co.querySelectorAll('.lc-vr-cl');[].forEach.call(g,function(e,j){var f=function(){e.classList.add('in');if(t[j])t[j].classList.add('in');};if(instant||LC.reduce)f();else tms.push(setTimeout(f,260+j*150));});}
  if(!INS.length){img(D.img,true);return;}
  /* 탭 */
  tabs.innerHTML=INS.map(function(x,i){return '<button type="button" role="tab" class="lc-vr-tab" id="'+uid+'t'+i+'" aria-selected="false" tabindex="-1">'+(x.tk||D.allTab)+'</button>';}).join('');
  ib.setAttribute('aria-labelledby',uid+'t0');
  var k=-1,lastP=null;
  function set(n,instant){if(n<0||n>=INS.length)return;k=n;tms.forEach(clearTimeout);tms=[];var x=INS[n],P=x.ph;
    [].forEach.call(tabs.children,function(b,i){b.setAttribute('aria-selected',i===n?'true':'false');b.tabIndex=i===n?0:-1;});ib.setAttribute('aria-labelledby',uid+'t'+n);
    pv.disabled=n===0;nx.disabled=n===INS.length-1;
    mark(x);
    var hh=D.head(x.tk);if(hd.innerHTML!==hh){hd.innerHTML=hh;if(!instant&&!LC.reduce){hd.classList.remove('sw');void hd.offsetWidth;hd.classList.add('sw');}}
    ib.innerHTML='<h4>'+(x.tk?'<span class="tk">'+x.tk+'</span>':'')+x.t+'</h4><p>'+x.e+'</p>';
    if(!instant&&!LC.reduce){ib.classList.remove('sw');void ib.offsetWidth;ib.classList.add('sw');}
    scr.classList.toggle('all',!P);
    if(P){lastP=P;img(D.img(P.img),instant);}
    marks(P);sr.innerHTML=P?P.p.map(function(s){return '<li>'+s+'</li>';}).join(''):'';pins(instant);}
  tabs.addEventListener('click',function(e){var b=e.target.closest('.lc-vr-tab');if(b)set([].indexOf.call(tabs.children,b));});
  tabs.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();var n=Math.max(0,Math.min(INS.length-1,k+d));set(n);tabs.children[n].focus();});
  pv.addEventListener('click',function(){set(k-1);});nx.addEventListener('click',function(){set(k+1);});
  var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(k<0)return;marks(INS[k].ph);pins(true);},120);});
  set(0,true);
  /* 처음 화면에 들어올 때 설명 상자 · 짚는 선을 한 번 그려 보임 */
  if(!LC.reduce){[].forEach.call(co.querySelectorAll('g,.lc-vr-cl'),function(e){e.classList.remove('in');});scr.classList.add('pre');
    LC.seen(q('.lc-vr-pw'),function(){scr.classList.remove('pre');pins(false);},.4);}
};

/* 2차 사용성 테스트 결과 — 원본 R2 데이터 그대로(생성기 롯데시네마_웹발표/r2_gen.py) */
(function(){
var SUM2={0:'‘숀 더 쉽’을 찾아 영화관 · 스페셜관 · 회차 · 좌석까지 골라 주세요.',1:'‘숀 더 쉽’을 찾아 선택해 주세요.',2:'잠실 근처 영화관 두 곳에서 ‘숀 더 쉽’이 상영하는지 확인해 주세요.',3:'고른 영화관들의 스페셜관 정보를 확인하고 비교한 뒤, 회차를 하나 골라 주세요.',4:'두 영화관 중 토요일 20-24시에 상영회차가 더 많은 곳을 찾고, 마음에 드는 회차를 선택해 주세요.',5:'두 사람이 나란히 앉을 수 있는 자리를 찾아 주세요. 자리가 없으면 인원, 영화, 시간은 그대로 두고 앉을 수 있는 다른 영화관이나 회차를 찾아 주세요.',6:'좌석 시야를 확인하고, 앉을 자리를 하나 골라 주세요.'};
var COLS=["영화 찾기", "상영 확인", "스페셜관 비교", "상영 시간 비교", "좌석 선택", "좌석 시야 확인"];
var ROWS=[["성공률", ["95%", "67%", "24%", "86%", "71%", "76%"], ["76%", "11%", "6%", "83%", "37%", null]], ["미션 시간", ["10초", "19초", "51초", "18초", "12초", "11초"], ["40초", "53초", "48초", "19초", "41초", null]], ["헛누름", ["0.8회", "1.5회", "4.4회", "1.3회", "3.4회", "3.8회"], ["5.6회", "2.8회", "26.2회", "2.4회", "9.7회", null]], ["체감 쉬움", ["4.3|5", "4.1|5", "3.7|5", "4.2|5", "4.6|5", "4.1|5"], ["2.4|5", "2.8|5", "3.5|5", "4.0|5", "4.6|5", null]], ["의견 · 포기 사유", ["검색 편함 7명", "지역 검색 편함 4명", "비교 방법 모름 2명", "나란히 보기 편함 2명", "다른 영화관 제안 편함 3명", "시야 버튼 잘 안 보임 3명"], [null, null, null, null, null, null]]];
var INS=[{"tk": "T1–T6", "t": "같은 미션 다섯 개 성공률이 42%에서 69%로 오름", "e": "새로 넣은 좌석 시야 확인은 76%, 남은 막힘은 <b>스페셜관 비교(24%)</b>에 몰림", "on": [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]], "ph": {"img": "b2_view", "r": [[0, 96, 390, 278], [14, 441, 178, 28]], "p": ["고른 자리에서 보이는 화면을 미리 봄", "좌석을 바꿔 가며 시야를 비교함"]}}, {"tk": "T3", "t": "스페셜관 차이를 비교하는 방법을 찾지 못함", "e": "실패 9명 모두 포기, 그중 6명은 스페셜관 정보를 열지 않음 · 미션 시간은 1차보다 3초 늘어남", "on": [[0, 2], [1, 2], [4, 2]], "ph": {"img": "h3_cmp", "r": [[14, 302, 100, 28], [138, 543, 118, 100]], "p": ["스페셜관 설명은 따로 눌러야 열림", "회차 카드엔 스페셜관 이름만 보임"]}}, {"tk": "T5", "t": "다른 영화관만 보여 주고, 같은 영화관 다른 시간은 안 보여 줌", "e": "포기 5명 · “몇 시가 되는지 알려 줘야 고를 수 있음”", "on": [[0, 4], [2, 4]], "ph": {"img": "i2_pop", "r": [[12, 284, 366, 338]], "p": ["같은 영화관의 다른 시간은 보여 주지 않음"]}}, {"tk": "T6", "t": "시야 보기 기능은 유용하나 버튼 클릭 및 인지 어려움", "e": "21명 중 16명 성공 · 버튼 가시성 부족 의견 3명", "on": [[0, 5], [4, 5]], "ph": {"img": "b2_view", "r": [[0, 96, 390, 278], [320, 108, 62, 58]], "p": ["좌석을 고른 뒤 버튼을 눌러야 열림", "앞 열 · 뒤 열을 눌러 비교함"]}}, {"tk": "T1 · T4", "t": "검색 · 나란히 보기를 쓴 미션은 거의 막히지 않음", "e": "영화 찾기 95% · 미션 시간 40초에서 10초, 상영 시간 비교 86%, 두 미션 모두 체감 쉬움 4점 이상", "on": [[0, 0], [1, 0], [0, 3], [3, 0], [3, 3]], "ph": {"img": "d4_content", "r": [[14, 110, 362, 40]], "p": ["검색창에 이름을 넣으면 바로 나옴"]}}, {"tk": "", "t": "남은 막힘을 화면(UI) 문제와 기능 문제로 나눔", "e": "<span class=\"lc-vr-gp\"><b>화면(UI) 문제</b><i>T3 · T6</i><span>기능은 있지만 화면에서 찾거나 알아보기 어려움</span></span><span class=\"lc-vr-gp\"><b>기능 문제</b><i>T5</i><span>찾아서 썼지만 원하는 결과가 나오지 않음</span></span>", "on": [[0, 2], [0, 5]], "soft": [[0, 4]], "ph": null}];
LC.parts['result2']=function(el){LC.vr(el,{cols:COLS,rows:ROWS,ins:INS,cmp:'1차',allTab:'정리',img:function(n){return 'lc/di/tb/'+n+'.png';},
  head:function(tk){var ids=(tk&&tk.indexOf('–')<0)?tk.match(/\d/g):null;return ids?ids.map(function(d){return '<span><i>T'+d+'</i>'+SUM2[d]+'</span>';}).join(''):'<span><i>T1–T6</i>'+SUM2[0]+'</span>';}});};
})();

/* ▼ design2 */
/* 최종 개선안 설계 — 사진 벽은 화면에 보이는 동안만 천천히 흐름(움직임 줄이기 설정이면 멈춘 그대로) */
LC.parts['design2']=function(el){
  if(LC.reduce||!('IntersectionObserver' in window))return;
  el.classList.add('lc-design2-a');
  new IntersectionObserver(function(es){es.forEach(function(e){el.classList.toggle('on',e.isIntersecting);});},{threshold:0}).observe(el.querySelector('.lc-design2-w'));
};

/* ▼ asistobe */
/* 최종 개선안 화면 변화 — 비교 페이지는 화면에 가까워질 때(앞 600px) 한 번 불러옴. 좁은 화면(틀이 숨은 경우)에서는 부르지 않음 */
LC.parts['asistobe']=function(el){
  var f=el.querySelector('.lc-asistobe-if'),st=el.querySelector('.lc-asistobe-st');
  function load(){if(!f.getAttribute('src')&&st.offsetWidth)f.src=f.getAttribute('data-src');}
  if(!('IntersectionObserver' in window)){load();return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load();if(f.getAttribute('src'))io.disconnect();}});},{rootMargin:'600px 0px'});
  io.observe(el);
  addEventListener('resize',function(){if(!f.getAttribute('src')&&el.getBoundingClientRect().top<innerHeight+600)load();});
};

/* ▼ ut3 */
/* 3차 사용성 테스트 — 2차와 같은 동작(ut2.js) */
LC.parts['ut3']=function(el){LC.parts['ut2'](el);};

/* ▼ result3 */
/* 3차 사용성 테스트 결과 — 원본 R3 데이터 그대로(생성기 롯데시네마_웹발표/r3w_gen.py). 원본도 인터랙션을 빼고 표 + 홈 화면만 둠(12-16) → 정적. 틀은 result2.js 의 LC.vr */
(function(){
var COLS=["영화 찾기", "상영 확인", "스페셜관 비교", "상영 시간 비교", "좌석 선택", "좌석 시야 확인", "스페셜관 골라 예매", "데이트 관 고르기"];
var ROWS=[["성공률", ["92%", "64%", "14%", "93%", "79%", "93%", "100%", "93%"], ["95%", "67%", "24%", "86%", "71%", "76%", null, null]], ["미션 시간", ["11초", "30초", "28초", "21초", "21초", "9초", "28초", "8초"], ["10초", "19초", "51초", "18초", "12초", "11초", null, null]], ["헛누름", ["2.2회", "1.5회", "1.6회", "1.6회", "3.9회", "3.9회", "1.6회", "0.5회"], ["0.8회", "1.5회", "4.4회", "1.3회", "3.4회", "3.8회", null, null]], ["체감 쉬움", ["4.5|5", "3.9|5", "4.5|5", "4.3|5", "4.2|5", "4.3|5", "4.5|5", "4.7|5"], ["4.3|5", "4.1|5", "3.7|5", "4.2|5", "4.6|5", "4.1|5", null, null]], ["의견 · 포기 사유", ["목록에 없음 3명", "지역 검색 편함 1명", "정보 보기 편함 3명", "비교 화면 구분 1명", "맞는 대안 없음 1명", "시야 보기 좋음 3명", "관별 설명 좋음 1명", "한 줄 요약 좋음 1명"], [null, null, null, null, null, null, null, null]]];
LC.parts['result3']=function(el){LC.vr(el,{cols:COLS,rows:ROWS,cmp:'2차',img:'lc/fn/home.webp'});};
})();

/* ▼ conclusion */
/* 프로젝트 결론 — 원본 CN. 1 = 사용성 테스트 세 줄(폰은 세 화면을 2.4초마다 돌며 상자) · 2 = 사후 설문 세 줄(f9 화면).
   화면에 들어오면 1, 한 바퀴(7.2초) 뒤 2. 탭을 누르면 그때부터는 누른 대로만 */
LC.parts.conclusion=function(el){
  var tw=el.querySelector('.lc-cn-tw'),scr=el.querySelector('.lc-cn-scr'),tabs=[].slice.call(el.querySelectorAll('.lc-cn-tab')),bx=el.querySelector('.lc-cn-bx'),dm=el.querySelector('.lc-cn-dim');
  var BX=[[12,104,366,50],[8,398,374,350],[12,333,366,98],[14,596,362,94]];
  var k=0,cy=null,auto=null,touched=false,vis=true;
  function sh(i){[].forEach.call(scr.querySelectorAll('img[data-s]'),function(im){im.classList.toggle('on',+im.dataset.s===i);});var b=BX[i];
    var x=b[0],y=b[1],w=b[2],h=b[3],r=10;bx.setAttribute('x',x);bx.setAttribute('y',y);bx.setAttribute('width',w);bx.setAttribute('height',h);
    /* 어둡게 덮고 상자 자리만 뚫는다(evenodd) — mask 는 이 쪽에서 그려지지 않아 길로 바꿈 */
    dm.setAttribute('d','M0 0H390V845H0Z M'+(x+r)+' '+y+'H'+(x+w-r)+'A'+r+' '+r+' 0 0 1 '+(x+w)+' '+(y+r)+'V'+(y+h-r)+'A'+r+' '+r+' 0 0 1 '+(x+w-r)+' '+(y+h)+'H'+(x+r)+'A'+r+' '+r+' 0 0 1 '+x+' '+(y+h-r)+'V'+(y+r)+'A'+r+' '+r+' 0 0 1 '+(x+r)+' '+y+'Z');}
  function set(n){k=n;clearInterval(cy);cy=null;
    tw.classList.toggle('focus',n>0);
    [].forEach.call(tw.querySelectorAll('tr[data-k]'),function(r){r.classList.toggle('on',+r.dataset.k===n);});
    tabs.forEach(function(t){t.setAttribute('aria-selected',+t.dataset.k===n?'true':'false');});
    scr.classList.toggle('show',n>0);
    if(n===2)sh(3);else{var c=0;sh(0);if(n===1&&!LC.reduce)cy=setInterval(function(){if(!vis)return;c=(c+1)%3;sh(c);},2400);}}
  tabs.forEach(function(t){t.addEventListener('click',function(){touched=true;clearTimeout(auto);set(+t.dataset.k);});});
  [].forEach.call(tw.querySelectorAll('tr[data-k]'),function(r){r.addEventListener('click',function(){touched=true;clearTimeout(auto);set(+r.dataset.k);});});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;},{threshold:0}).observe(el);
  LC.seen(el,function(){if(touched)return;set(1);if(!LC.reduce)auto=setTimeout(function(){if(!touched)set(2);},7200);},.35);
};

/* ▼ retro */
/* 팀 회고 — '프로젝트 회고 전체 보기' 로 전문 세 칸 대화창(원본 rtOpen · rtClose). 바깥 누르기 · ESC · × 로 닫음 */
LC.parts.retro=function(el){
  var d=el.querySelector('.lc-rt-d'),b=el.querySelector('.lc-rt-open');if(!d||!b)return;
  /* 대화창은 .rv(변형) 밖, 본문 맨 끝으로 옮겨 겹침 문제를 피한다 — .kc 안이라 글자 · 색 변수는 그대로 */
  var host=el.closest('.kc')||document.body;host.appendChild(d);
  b.addEventListener('click',function(){if(d.showModal)d.showModal();else d.setAttribute('open','');d.querySelector('.lc-rt-db').scrollTop=0;});
  function close(){if(d.close)d.close();else d.removeAttribute('open');b.focus();}
  d.querySelector('.lc-rt-x').addEventListener('click',close);
  d.addEventListener('click',function(e){if(e.target===d)close();});
};
