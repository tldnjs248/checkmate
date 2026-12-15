/* 현장에서 들은 말 — 말풍선마다 화면에 들어오면 한 번 떠오르고, 결론 문장은 줄마다 올라온다 */
LC.parts['quotes']=function(el){
  if(LC.reduce||!('IntersectionObserver' in window))return;
  el.classList.add('lc-quotes-a');
  [].forEach.call(el.querySelectorAll('.lc-quotes-b,.lc-quotes-k'),function(b){LC.seen(b,function(){b.classList.add('on');},.35);});
};
