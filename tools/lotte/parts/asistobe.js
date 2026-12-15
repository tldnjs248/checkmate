/* 최종 개선안 화면 변화 — 비교 페이지는 화면에 가까워질 때(앞 600px) 한 번 불러옴. 좁은 화면(틀이 숨은 경우)에서는 부르지 않음 */
LC.parts['asistobe']=function(el){
  var f=el.querySelector('.lc-asistobe-if'),st=el.querySelector('.lc-asistobe-st');
  function load(){if(!f.getAttribute('src')&&st.offsetWidth)f.src=f.getAttribute('data-src');}
  if(!('IntersectionObserver' in window)){load();return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load();if(f.getAttribute('src'))io.disconnect();}});},{rootMargin:'600px 0px'});
  io.observe(el);
  addEventListener('resize',function(){if(!f.getAttribute('src')&&el.getBoundingClientRect().top<innerHeight+600)load();});
};
