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
