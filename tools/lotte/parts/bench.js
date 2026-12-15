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
