/* 사용자 리서치 — 사진 벽은 화면에 보일 때만 흐른다 */
LC.parts['research']=function(el){
  if(LC.reduce||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(es){es.forEach(function(e){el.classList.toggle('on',e.isIntersecting);});},{threshold:0}).observe(el.querySelector('.lc-research-w'));
};
