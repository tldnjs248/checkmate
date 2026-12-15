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
