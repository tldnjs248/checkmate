/* 최종 개선안 설계 — 사진 벽은 화면에 보이는 동안만 천천히 흐름(움직임 줄이기 설정이면 멈춘 그대로) */
LC.parts['design2']=function(el){
  if(LC.reduce||!('IntersectionObserver' in window))return;
  el.classList.add('lc-design2-a');
  new IntersectionObserver(function(es){es.forEach(function(e){el.classList.toggle('on',e.isIntersecting);});},{threshold:0}).observe(el.querySelector('.lc-design2-w'));
};
