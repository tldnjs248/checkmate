/* ── 오프닝 영상 ── 자동 재생 없음. 가운데 단추를 누르면 소리와 함께 재생, 그 뒤로는 기본 조작 막대를 쓴다 */
LC.parts['news']=function(el){
  var w=el.querySelector('.lc-news-v'),v=el.querySelector('.lc-news-vid'),b=el.querySelector('.lc-news-p');
  v.removeAttribute('controls');
  /* 뉴스용 첫 장면이 아직 없으면 원본 오프닝 첫 장면으로 */
  var t=new Image();t.onerror=function(){v.setAttribute('poster','lc/opening_poster.jpg');};t.src=v.getAttribute('poster');
  b.addEventListener('click',function(){w.classList.add('is-play');v.setAttribute('controls','');v.muted=false;
    var p=v.play();if(p&&p.catch)p.catch(function(){});v.focus();});
  v.addEventListener('ended',function(){v.removeAttribute('controls');w.classList.remove('is-play');try{v.currentTime=0;}catch(e){}v.load();});
};
