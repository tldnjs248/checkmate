/* ── 영화관 질문 (원본 MV) ──
   원본은 Enter 로 0 포스터 흩뿌림 → 1 포스터가 비켜 서고 첫 질문 → 2 첫 질문이 위로 빠지고 두 번째 질문.
   여기서는 화면에 들어오면 흩뿌림 → 첫 질문까지 한 번 재생하고, 무대를 누르거나 넘기기 단추로 두 질문을 오간다. */
LC.parts['question']=function(el){
  var s=el.querySelector('.lc-question-s'),P=[].slice.call(s.querySelectorAll('.lc-question-p')),
      Q=[el.querySelector('.lc-question-q1'),el.querySelector('.lc-question-q2')],
      B=[].slice.call(el.querySelectorAll('.lc-question-b')),C=el.querySelector('.lc-question-c b'),k=0,tm=0;
  /* 낱말 나누기 — 원본과 같은 방식 */
  Q.forEach(function(q){var i=0,out=[];[].slice.call(q.childNodes).forEach(function(nd){
    if(nd.nodeType===3){nd.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t))out.push(document.createTextNode(t));else{var sp=document.createElement('span');sp.className='w';sp.textContent=t;sp.style.setProperty('--i',i++);out.push(sp);}});}
    else{nd.classList.add('w');nd.style.setProperty('--i',i++);out.push(nd);}});
    q.textContent='';out.forEach(function(o){q.appendChild(o);});q.style.setProperty('--n',i);});
  /* 비켜 선 자리 — 원본 식: 가운데 타원(가로 800 · 세로 240 / 1920×1080) 밖으로 밀어냄 */
  function place(){var W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;var a=W*.417,b=H*.222,pw=P[0].offsetWidth,ph=P[0].offsetHeight;
    /* 글이 여러 줄로 접히는 좁은 화면은 실제 글 크기 + 포스터 반 크기만큼 비운다 */
    Q.forEach(function(q){var r=document.createRange();r.selectNodeContents(q);var t=r.getBoundingClientRect();if(t.width){a=Math.max(a,t.width/2+pw*.5+8);b=Math.max(b,t.height/2+ph*.5+8);}});
    P.forEach(function(p){var x=parseFloat(p.style.getPropertyValue('--x')),y=parseFloat(p.style.getPropertyValue('--y')),
      dx=(x-50)/100*W,dy=(y-50)/100*H,r=Math.hypot(dx/a,dy/b)||.01,m=Math.sqrt(r*r+1)/r;
      p.style.setProperty('--qx',(50+dx*m/W*100).toFixed(2));p.style.setProperty('--qy',(50+dy*m/H*100).toFixed(2));});}
  place();if('ResizeObserver' in window)new ResizeObserver(place).observe(s);else addEventListener('resize',place);
  function set(n){var was=k;k=n;
    s.classList.toggle('is-q',n>=1);
    Q[0].style.setProperty('--dl',n===1&&was<1?'.45s':'0s');
    Q[0].classList.toggle('on',n===1);Q[0].classList.toggle('out',n>=2);Q[1].classList.toggle('on',n>=2);
    C.textContent=Math.max(1,n);B[0].disabled=n<=1;B[1].disabled=n>=2;}
  B.forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var n=k+(+b.getAttribute('data-d'));if(n>=1&&n<=2)set(n);});});
  s.addEventListener('click',function(){if(k<1)return;set(k===2?1:2);});
  set(0);B[1].disabled=true;
  if(LC.reduce){s.classList.add('is-rm','is-on','is-set');set(1);return;}
  LC.seen(s,function(){s.classList.add('is-on');
    tm=setTimeout(function(){set(1);setTimeout(function(){s.classList.add('is-set');},1300);},1500);},.45);
};
