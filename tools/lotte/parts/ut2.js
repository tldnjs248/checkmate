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
