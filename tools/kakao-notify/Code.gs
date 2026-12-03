/**
 * 포트폴리오 문의 → 카카오톡 「나에게 보내기」 + 메일 사본 (2026-12-03)
 *
 * 사이트(GitHub Pages)는 정적이라 카카오 토큰을 품을 수 없다. 이 스크립트가 토큰을 맡고,
 * 사이트 문의 폼이 보낸 내용을 받아 내 카카오톡(나와의 채팅)과 내 메일로 넘긴다.
 *
 * 비밀 값은 이 파일에 쓰지 않는다 — [스크립트 속성] 또는 저장소에 올리지 않는 Config.gs(var CONFIG={…})에 둔다.
 *   KAKAO_REST_KEY      카카오 앱 REST API 키
 *   KAKAO_SECRET        (선택) 카카오 앱 Client Secret 을 켰다면 그 값
 *   REDIRECT_URI        이 웹 앱 주소(…/exec) — 카카오 로그인 Redirect URI 에도 같은 값
 *   NOTIFY_EMAIL        (선택) 사본을 받을 메일 — 없으면 이 스크립트를 가진 구글 계정
 *   SETUP_STATE         (자동) 연결할 때 한 번 쓰는 문자열 — 남이 자기 카톡을 대신 연결하지 못하게 막는다
 *   KAKAO_REFRESH       (자동) 연결이 끝나면 스크립트가 채운다
 *
 * 처음 한 번: 웹 앱 주소 뒤에 ?connect=1 을 붙여 열고 「카카오로 연결하기」 → 로그인 · 동의 → 「연결 완료」와 시험 톡.
 * (편집기에서 connectUrl 을 실행해 로그의 주소를 열어도 같다)
 * 연결이 끝나면 매일 토큰 갱신 트리거(installTrigger)가 저절로 걸린다 — 두 달 만료를 막는다.
 */

var SITE = 'https://tldnjs248.github.io/checkmate/';
var P = PropertiesService.getScriptProperties();

/* 설정 — 스크립트 속성이 먼저, 없으면 Config.gs(저장소에 올리지 않는 파일)의 값, 메일은 이 구글 계정 */
function cfg_(k) {
  var v = P.getProperty(k); if (v) return v;
  var C = (typeof CONFIG === "object" && CONFIG) || {};
  if (C[k]) return C[k];
  if (k === "NOTIFY_EMAIL") return Session.getEffectiveUser().getEmail();
  return "";
}

/* ── 웹 앱 입구 ─────────────────────────────────────────────── */

// 카카오 로그인이 돌려보내는 곳 (?code=…&state=…)
function doGet(e) {
  var q = (e && e.parameter) || {};
  if (q.connect) {
    if (P.getProperty("KAKAO_REFRESH")) return html_("이미 연결되어 있습니다. 다시 연결하려면 스크립트 속성 KAKAO_REFRESH 를 지운 뒤 들어오세요.");
    var u = connectUrl();
    return html_("<a href=\"" + u + "\" target=\"_top\" style=\"display:inline-block;padding:14px 22px;background:#FEE500;color:#191919;border-radius:6px;text-decoration:none;font-weight:600\">카카오로 연결하기</a>");
  }
  if (!q.code) return html_('포트폴리오 알림 서버가 동작 중입니다.');
  var want = P.getProperty('SETUP_STATE');
  if (!want || q.state !== want) return html_('연결 주소가 맞지 않습니다. 편집기에서 connectUrl 을 다시 실행해 나온 주소로 들어오세요.');
  var r = token_({ grant_type: 'authorization_code', code: q.code, redirect_uri: cfg_('REDIRECT_URI') });
  if (!r.refresh_token) return html_('연결하지 못했습니다: ' + JSON.stringify(r));
  saveTokens_(r);
  P.deleteProperty('SETUP_STATE');            // 한 번 쓰고 버린다
  try { installTrigger(); } catch (err) { console.error('트리거', err); }
  var ok = memo_('포트폴리오 알림이 연결되었습니다.\n이제 사이트에서 문의가 오면 여기로 알려 드립니다.');
  return html_(ok ? '연결 완료 — 카카오톡 「나와의 채팅」을 확인하세요.' : '토큰은 저장했지만 시험 톡을 보내지 못했습니다. 실행 기록을 확인하세요.');
}

// 사이트 문의 폼
function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var name = clean_(d.name, 40), email = clean_(d.email, 100), msg = String(d.message || '').trim().slice(0, 2000);
    if (d.company) return json_({ ok: true });                       // 사람이 못 보는 칸을 채웠다 = 봇. 조용히 끝낸다
    if (!(Number(d.t) >= 3000)) return json_({ ok: false, error: 'fast' });
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || msg.length < 5) return json_({ ok: false, error: 'invalid' });

    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      var c = CacheService.getScriptCache();
      var n = Number(c.get('n') || 0);
      if (n >= 10) return json_({ ok: false, error: 'busy' });          // 한 시간에 10통까지
      var key = 'm' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, email + msg));
      if (c.get(key)) return json_({ ok: true, dup: true });           // 같은 글을 두 번 누른 것
      c.put('n', String(n + 1), 3600); c.put(key, '1', 600);
    } finally { lock.releaseLock(); }

    var page = clean_(d.page, 200);
    var full = '이름: ' + name + '\n이메일: ' + email + (page ? '\n보낸 쪽: ' + page : '') + '\n\n' + msg;
    var mailOk = true;
    try {
      MailApp.sendEmail({ to: cfg_('NOTIFY_EMAIL'), replyTo: email, name: '포트폴리오 문의',
                          subject: '[포트폴리오] ' + name + '님 문의', body: full + '\n\n— ' + SITE });
    } catch (err) { mailOk = false; console.error('메일 실패', err); }
    var head = '[포트폴리오 문의]\n' + name + ' · ' + email + '\n\n';
    var talk = head + (msg.length > 200 - head.length ? msg.slice(0, 197 - head.length) + '…' : msg);   // 카톡 글은 200자까지
    var kakaoOk = memo_(talk);
    return json_({ ok: kakaoOk || mailOk, kakao: kakaoOk, mail: mailOk });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

/* ── 카카오 ───────────────────────────────────────────────── */

function token_(params) {
  params.client_id = cfg_('KAKAO_REST_KEY');
  var sec = cfg_('KAKAO_SECRET'); if (sec) params.client_secret = sec;
  var res = UrlFetchApp.fetch('https://kauth.kakao.com/oauth/token', { method: 'post', payload: params, muteHttpExceptions: true });
  return JSON.parse(res.getContentText() || '{}');
}

function saveTokens_(r) {
  if (r.refresh_token) P.setProperty('KAKAO_REFRESH', r.refresh_token);   // 만료 한 달 안쪽에서 갱신하면 새 값이 온다
  if (r.access_token) CacheService.getScriptCache().put('at', r.access_token, Math.min(21000, (r.expires_in || 21600) - 300));
}

function accessToken_(force) {
  var c = CacheService.getScriptCache();
  var at = !force && c.get('at');
  if (at) return at;
  var rt = P.getProperty('KAKAO_REFRESH');
  if (!rt) throw new Error('카카오가 아직 연결되지 않았습니다(connectUrl).');
  var r = token_({ grant_type: 'refresh_token', refresh_token: rt });
  if (!r.access_token) throw new Error('토큰 갱신 실패: ' + JSON.stringify(r));
  saveTokens_(r);
  return r.access_token;
}

function memo_(text) {
  var tpl = { object_type: 'text', text: text, link: { web_url: SITE, mobile_web_url: SITE }, button_title: '사이트 열기' };
  for (var i = 0; i < 2; i++) {
    try {
      var res = UrlFetchApp.fetch('https://kapi.kakao.com/v2/api/talk/memo/default/send', {
        method: 'post', headers: { Authorization: 'Bearer ' + accessToken_(i > 0) },
        payload: { template_object: JSON.stringify(tpl) }, muteHttpExceptions: true });
      if (res.getResponseCode() === 200) return true;
      console.error('카카오 전송 실패', res.getResponseCode(), res.getContentText());
      if (res.getResponseCode() !== 401) return false;                 // 401 이면 토큰을 새로 받아 한 번 더
    } catch (err) { console.error(err); return false; }
  }
  return false;
}

/* ── 편집기에서 직접 실행하는 것 ─────────────────────────────── */

// 1) 연결 주소 만들기 — 실행 후 [실행 로그]의 주소를 브라우저에서 연다
function connectUrl() {
  if (!P.getProperty('SETUP_STATE')) P.setProperty('SETUP_STATE', Utilities.getUuid());
  var u = 'https://kauth.kakao.com/oauth/authorize?response_type=code&scope=talk_message'
        + '&client_id=' + encodeURIComponent(cfg_('KAKAO_REST_KEY'))
        + '&redirect_uri=' + encodeURIComponent(cfg_('REDIRECT_URI'))
        + '&state=' + encodeURIComponent(P.getProperty('SETUP_STATE'));
  console.log(u);
  return u;
}

// 2) 매일 토큰 갱신 트리거 — 한 번만 실행
function installTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'keepAlive') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('keepAlive').timeBased().everyDays(1).atHour(9).create();
  console.log('매일 09시 토큰 갱신을 걸었습니다.');
}

function keepAlive() { accessToken_(true); }

// 시험 — 카톡 한 통
function testTalk() { console.log(memo_('[시험] 포트폴리오 알림 시험입니다.') ? '보냄' : '실패 — 로그 확인'); }

/* ── 도우미 ───────────────────────────────────────────────── */

function clean_(v, max) { return String(v || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function html_(t) { return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width"><p style="font:16px/1.6 sans-serif;padding:32px">' + t + '</p>'); }
