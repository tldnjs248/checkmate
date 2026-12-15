/* ── 롯데시네마 상세 공통 동작 ──
   부품마다 LC.parts.<이름> = function(el){…} 를 등록하면, 본문이 그려진 뒤
   [data-lc="<이름>"] 요소마다 한 번씩 부른다. 결과 보기 창은 [data-lc-ov] 단추가 연다. */
(function(){
  var LC=window.LC=window.LC||{parts:{}};
  LC.reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 화면에 들어오면 한 번 부름 */
  LC.seen=function(el,fn,th){if(!('IntersectionObserver' in window)){fn();return;}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();fn();}});},{threshold:th||.3});io.observe(el);};
  /* 결과 보기 창 */
  var ov=null;
  function ovClose(){if(!ov)return;ov.classList.remove('on');document.documentElement.classList.remove('lc-ovopen');setTimeout(function(){if(!ov.classList.contains('on'))ov.querySelector('iframe').src='about:blank';},300);}
  LC.open=function(src,t,m){
    if(!ov){ov=document.createElement('div');ov.className='lc-ov';ov.innerHTML='<div class="lc-ov-d" role="dialog" aria-modal="true"><div class="lc-ov-h"><p class="lc-ov-t"></p><a class="lc-ov-a" target="_blank" rel="noopener">새 창으로 열기 ↗</a><button class="lc-ov-x" type="button" aria-label="닫기">×</button></div><iframe class="lc-ov-f" title=""></iframe></div>';document.body.appendChild(ov);
      ov.addEventListener('click',function(e){if(e.target===ov)ovClose();});ov.querySelector('.lc-ov-x').addEventListener('click',ovClose);addEventListener('keydown',function(e){if(e.key==='Escape')ovClose();});}
    ov.querySelector('.lc-ov-t').innerHTML=t+(m?'<small>'+m+'</small>':'');ov.querySelector('.lc-ov-a').href=src.replace(/[?&]embed\b/,'');
    var f=ov.querySelector('iframe');f.title=t;f.src=src;ov.classList.add('on');document.documentElement.classList.add('lc-ovopen');ov.querySelector('.lc-ov-x').focus();};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lc-ov]');if(!b)return;e.preventDefault();LC.open(b.getAttribute('data-lc-ov'),b.getAttribute('data-t')||b.textContent.trim(),b.getAttribute('data-m')||'');});
  /* 본문이 들어오면 부품을 깨운다 */
  function boot(){var els=document.querySelectorAll('.kc [data-lc]');if(!els.length)return false;
    [].forEach.call(els,function(el){var f=LC.parts[el.getAttribute('data-lc')];if(f&&!el.__lc){el.__lc=1;try{f(el);}catch(err){console.error('LC part',el.getAttribute('data-lc'),err);}}});return true;}
  LC.boot=boot;
  /* 부품 등록(이 파일 뒤에 이어 붙음)이 끝난 다음 틱부터 찾는다 */
  function wait(n){if(boot()||n>200)return;setTimeout(function(){wait(n+1);},50);}
  setTimeout(function(){wait(0);},0);
})();
