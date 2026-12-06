/* 문의 폼 (2026-12-03 사용자 지정) — "외부 사람이 나에게 메일을 보낼 때 카카오톡으로 알림"
   쪽 안의 메일 링크(mailto:)를 누르면 메일 앱 대신 이 폼이 뜬다. 보내면 Apps Script(tools/kakao-notify/Code.gs)가
   내 카카오톡 「나와의 채팅」과 내 메일로 넘긴다. ENDPOINT 가 비어 있으면 아무것도 하지 않는다(메일 링크가 예전처럼 동작). */
(function () {
  // 「이메일 복사」 버튼 (메인 · 어바웃 공통) — 폼이 꺼져 있어도 동작
  var cb = document.getElementById('copy-email'), cs = document.getElementById('copy-status');
  if (cb) cb.addEventListener('click', function () {
    if (cs) cs.hidden = true;
    var ok = function () { cb.textContent = '복사했습니다'; };
    var fail = function () { cb.textContent = '복사 실패'; if (cs) { cs.textContent = '복사하지 못했습니다. 이메일 주소: ' + cb.dataset.email; cs.hidden = false; } };
    var old = function () {   // 클립보드 권한이 없을 때 — 숨은 글상자를 골라 복사
      var t = document.createElement('textarea'); t.value = cb.dataset.email; t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select();
      var done = false; try { done = document.execCommand('copy'); } catch (e) {} t.remove(); cb.focus();
      (done ? ok : fail)();
    };
    (navigator.clipboard ? navigator.clipboard.writeText(cb.dataset.email) : Promise.reject()).then(ok, old);
    setTimeout(function () { cb.textContent = '이메일 복사'; }, 1600);
  });

  var ENDPOINT = window.CONTACT_ENDPOINT || 'https://script.google.com/macros/s/AKfycbxibC7xiyRtVj_ahQyJJ4R53KLpp8OJ4araP-PEdcCxb4_cq9AZr47hNZZWu0WAud7M/exec';   // Apps Script 웹 앱(tools/kakao-notify)
  if (!ENDPOINT || !window.fetch || typeof HTMLDialogElement !== 'function') return;
  var MAIL = 'tldnjs248@gmail.com', dlg, form, status, opened = 0, last;

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'cf';
    dlg.setAttribute('aria-labelledby', 'cf-t');
    dlg.innerHTML =
      '<form class="cf__f" novalidate autocomplete="on">' +
        '<div class="cf__h"><p class="cf__k">CONTACT</p><h2 id="cf-t">메일 보내기</h2>' +
          '<button type="button" class="cf__x" aria-label="닫기">✕</button></div>' +
        '<p class="cf__d">남겨 주시면 바로 확인하고, 적어 주신 이메일로 답장드리겠습니다.</p>' +
        '<label class="cf__l">이름<input id="cf-name" name="name" type="text" required maxlength="40" autocomplete="name"></label>' +
        '<label class="cf__l">이메일<input id="cf-email" name="email" type="email" required maxlength="100" autocomplete="email" inputmode="email"></label>' +
        '<label class="cf__l">내용<textarea name="message" required minlength="5" maxlength="2000" rows="6"></textarea></label>' +
        '<label class="cf__hp" aria-hidden="true">회사<input name="company" tabindex="-1" autocomplete="off"></label>' +
        '<p class="cf__s" role="status" aria-live="polite"></p>' +
        '<div class="cf__a"><button type="submit" class="cf__b">보내기</button>' +
          '<a class="cf__m" href="mailto:' + MAIL + '">메일 앱으로 쓰기 ↗</a></div>' +
        '<p class="cf__n">이름 · 이메일은 답장에만 씁니다.</p>' +
      '</form>' +
      '<div class="cf__done" hidden><div><p class="cf__k">CONTACT</p><h2>보냈습니다</h2></div>' +
        '<p class="cf__d"></p><button type="button" class="cf__b cf__close">닫기</button></div>';
    document.body.appendChild(dlg);
    form = dlg.querySelector('form');
    status = dlg.querySelector('.cf__s');
    dlg.querySelector('.cf__x').addEventListener('click', close);
    dlg.querySelector('.cf__close').addEventListener('click', close);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });   // 바깥 어두운 곳
    dlg.addEventListener('close', function () { document.documentElement.classList.remove('cf-open'); if (last) last.focus(); });
    form.addEventListener('submit', send);
  }

  function open(from) {
    if (!dlg) build();
    last = from;
    form.hidden = false; dlg.querySelector('.cf__done').hidden = true;
    remember();
    status.textContent = ''; opened = Date.now();
    document.documentElement.classList.add('cf-open');
    dlg.showModal();
    (form.elements.name.value ? form.elements.message : form.elements.name).focus();
  }

  /* 자동 완성 — 한 번 보낸 이름 · 이메일을 이 브라우저(localStorage)에만 기억해 두고 다음에 채운다.
     브라우저 자체 자동 완성(autocomplete="name" · "email")도 그대로 뜬다 */
  var KEY = 'cf-who';
  function remember() {
    var f = form.elements;
    try { var w = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (w) { if (!f.name.value) f.name.value = w.name || ''; if (!f.email.value) f.email.value = w.email || ''; } } catch (e) {}
  }
  function close() { dlg.close(); }

  function say(t) { status.textContent = t; }

  function send(e) {
    e.preventDefault();
    var f = form.elements, btn = form.querySelector('.cf__b');
    var name = f.name.value.trim(), email = f.email.value.trim(), message = f.message.value.trim();
    if (!name) { say('이름을 적어 주세요.'); f.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('답장받을 이메일을 확인해 주세요.'); f.email.focus(); return; }
    if (message.length < 5) { say('내용을 다섯 글자 이상 적어 주세요.'); f.message.focus(); return; }
    btn.disabled = true; btn.textContent = '보내는 중…'; say('');
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },   // 단순 요청 — Apps Script 가 사전 확인(OPTIONS)을 받지 못한다
      body: JSON.stringify({ name: name, email: email, message: message, company: f.company.value,
                             page: document.title, t: Date.now() - opened })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.ok) {
        form.hidden = true;
        var done = dlg.querySelector('.cf__done');
        done.querySelector('.cf__d').textContent = '확인 후 ' + email + ' 으로 답장드리겠습니다.';
        done.hidden = false; done.querySelector('.cf__b').focus();
        try { localStorage.setItem(KEY, JSON.stringify({ name: name, email: email })); } catch (e) {}
        f.message.value = '';   // 이름 · 이메일은 남겨 둔다 — 폼을 비우지 않아야 브라우저도 자동 완성 기록으로 저장한다
      } else {
        say(d && d.error === 'busy' ? '지금은 보낼 수 없습니다. 잠시 뒤에 다시 보내거나 메일 앱으로 써 주세요.'
          : d && d.error === 'fast' ? '조금 뒤에 다시 눌러 주세요.'
          : '보내지 못했습니다. 메일 앱으로 써 주세요.');
      }
    }).catch(function () {
      say('보내지 못했습니다. 메일 앱으로 써 주세요.');
    }).then(function () { btn.disabled = false; btn.textContent = '보내기'; });
  }

  // 쪽 안의 메일 링크를 폼으로 — 폼 안의 「메일 앱으로 쓰기」는 그대로 메일 앱을 연다
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || a.closest('.cf') || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    open(a);
  });
})();
