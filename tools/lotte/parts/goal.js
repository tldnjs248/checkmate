/* 프로젝트 목표(원본 #sgl · GL) — 1920×1080 무대를 상자 폭에 맞춰 덮어 그리고(cover), 화면에 들어오면 불을 켠다 */
LC.parts.goal=function(el){
  var sc=el.querySelector('.lc-goal-sc'),st=el.querySelector('.lc-goal-st');
  function fit(){var w=sc.clientWidth,h=sc.clientHeight;if(!w||!h)return;var k=Math.max(w/1920,h/1080);
    st.style.transform='translate('+((w-1920*k)/2).toFixed(1)+'px,'+((h-1080*k)/2).toFixed(1)+'px) scale('+k.toFixed(4)+')';}
  fit();if('ResizeObserver' in window)new ResizeObserver(fit).observe(sc);else addEventListener('resize',fit);
  if(LC.reduce){sc.classList.add('pnt','mg');return;}
  LC.seen(sc,function(){sc.classList.add('mg');},.45);
};
