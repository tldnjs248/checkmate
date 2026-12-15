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
