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
