/* 팀 회고 — '프로젝트 회고 전체 보기' 로 전문 세 칸 대화창(원본 rtOpen · rtClose). 바깥 누르기 · ESC · × 로 닫음 */
LC.parts.retro=function(el){
  var d=el.querySelector('.lc-rt-d'),b=el.querySelector('.lc-rt-open');if(!d||!b)return;
  /* 대화창은 .rv(변형) 밖, 본문 맨 끝으로 옮겨 겹침 문제를 피한다 — .kc 안이라 글자 · 색 변수는 그대로 */
  var host=el.closest('.kc')||document.body;host.appendChild(d);
  b.addEventListener('click',function(){if(d.showModal)d.showModal();else d.setAttribute('open','');d.querySelector('.lc-rt-db').scrollTop=0;});
  function close(){if(d.close)d.close();else d.removeAttribute('open');b.focus();}
  d.querySelector('.lc-rt-x').addEventListener('click',close);
  d.addEventListener('click',function(e){if(e.target===d)close();});
};
