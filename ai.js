/* AI 쪽 v7 — 내용과 인터랙션 (2026-12-13)
   내용은 아래 배열에서만 고친다. 숫자는 AI활용_자료정리/02_포폴_문안.md 와 같아야 한다. */
(() => {
  'use strict';

  /* 기획 전 과정 — [이름, 한 줄] */
  const RANGE = [
    ['리서치', '기사 · 공식 자료를 원문과 대조하고, 수치는 직접 집계'],
    ['데이터 분석', '소셜 매트릭스(앱 리뷰 12,896건 수집 · 분류), 사용성 평가 결과 분석'],
    ['프로토타입', '새 기능 화면과 클릭 프로토타입'],
    ['평가 웹 · 데이터 관리', '미션을 스스로 판정하는 사용성 평가 웹 제작, 응답 저장 · 지난 판과 결과 비교'],
    ['기획 문서 · 장표', '화면설계서 4벌, 운영정의서 · 기능정의서, 장표 약 110장'],
    ['구현 · 배포', '포트폴리오 사이트, 발표 웹 쇼잉, 문의 폼 알림']
  ];

  /* 다섯 단계 — [단계, 하는 일, 습관, 설명, 프롬프트, 결과 숫자, 결과 설명] */
  const STEPS = [
    ['묻기', '조사와 개념 정리', '견적 먼저', '큰 일은 바로 시키지 않습니다. 가능한지, 얼마나 드는지부터 듣고 범위를 정합니다.',
      '작업 전에 가능 여부와 예상 사용량만 먼저 알려 주세요.', '하룻밤', '발표 배경조사, 근거 카드 3개'],
    ['만들기', '장표 · 문서 · 코드', '작게, 글로 먼저', '한 명 · 한 장으로 먼저 시험합니다. 구성을 글로 확인한 뒤에 만들게 해서 다시 만드는 일을 줄입니다.',
      '먼저 참가자 한 명으로 분석해 보겠습니다. 내용은 텍스트로 확인하고, 확정되면 HTML로 만들겠습니다.', '약 110장', '팀 양식 그대로 만든 HTML 장표'],
    ['연결', '피그마 · 브라우저 · 영상 도구', '원본을 직접 읽고 재게', '캡처를 붙여 설명하지 않습니다. AI가 원본을 열어 숫자로 재게 하고, 필요한 부분만 잘라 줘 읽는 양도 줄입니다.',
      '배포된 주소를 화면 폭마다 열어 머리띠 높이를 재고, 다른 곳이 있으면 원인부터 알려 주세요.', '80 · 72 · 80px', '「달라 보인다」를 숫자와 원인 셋으로'],
    ['가르치기', '기준을 문서로', '피드백은 규칙으로', '고친 이유를 대화로 끝내지 않습니다. 예시와 함께 규칙서에 적어, 다음 문서는 처음부터 그 기준으로 나오게 합니다.',
      '규칙서를 고쳐 주세요. 규칙서만 읽고도 화면설계서를 완성할 수 있을 만큼 자세히 적어 주세요.', '1,659줄', '규칙서 하나로 화면설계서 4벌'],
    ['맡기기', '에이전트 업무 배분 · 한 작업 최대 16개', '쪼개고, 나누고, 따로 검수', '일을 서로 겹치지 않는 단위로 쪼개 에이전트마다 하나씩 맡깁니다. 지침서와 본보기 한 벌을 먼저 만들어 모두 같은 기준으로 일하게 하고, 결과는 다른 에이전트가 원본과 대조해 검수합니다. 무엇을 보여 줄지와 배포는 제가 정합니다.',
      '기능 열 개를 하나씩 에이전트에게 나눠 동시에 맡겨 주세요. 지침서와 본보기를 먼저 읽게 하고, 끝나면 두 기능씩 묶어 다른 에이전트가 원본과 대조해 검수하게 해 주세요.', '최대 10개 동시', '기능 10개를 동시에, 검수 5개가 이어서']
  ];

  /* 프롬프트 네 칸 */
  const ANAT = [
    ['범위', '특별관 편수를 다시 정확하게 조사해 주세요.'],
    ['맥락', '연도별로 얼마나 성장했는지가 핵심이라, 콘텐츠별 세부 내용은 필요하지 않습니다.'],
    ['기준', '근거는 공식 자료 · 데이터 · 논문 · 기사만 씁니다. 출처는 수치 바로 아래에 달아 주세요.'],
    ['형식', '먼저 텍스트로 정리해 주세요.']
  ];

  /* 기준 여섯 — [이름, 설명, 프롬프트] */
  const RULES = [
    ['근거는 출처가 있는 것만', '공식 자료 · 데이터 · 논문 · 기사만 쓰고, 출처는 수치 바로 아래에 둡니다.',
      '근거는 공식 자료 · 데이터 · 논문 · 기사만 씁니다. 출처는 수치 바로 아래에 달아 주세요.'],
    ['비교는 같은 기준으로', '두 결과를 비교하기 전에 판정 기준부터 맞춥니다.',
      '1차와 2차는 같은 판정 기준으로 비교합니다. 정보를 어디까지 확인했는지로 성공과 부분 성공을 나눠 다시 판정해 주세요.'],
    ['풀 수 있는 문제만', '문제 정의에는 앱 안에서 해결할 수 있는 근거만 넣습니다.',
      '이 근거는 앱 안에서 해결할 수 없는 문제라 문제 정의에서 뺍니다. 대신 들어갈 근거를 정리해 주세요.'],
    ['사실과 해석은 나눠서', '관찰한 행동은 사실로 쓰고, 의도는 추론으로만 덧붙입니다.',
      '관찰한 행동을 사실로 적고, 의도는 \'~로 보인다\' 정도의 추론으로만 덧붙입니다.'],
    ['문서는 읽히는 만큼만', '「이 문서만 보고 만들 수 있는가」와 「끝까지 읽히는가」를 둘 다 봅니다.',
      '이 화면설계서는 실무에서 그대로 쓰는 수준으로 갑니다. 한 장으로 끝나는 내용은 한 장으로 합쳐 주세요.'],
    ['원문과 최종본은 그대로', '압축해도 원래 말투는 지키고, 팀이 정한 최종본은 바꾸지 않습니다.',
      '본문은 줄이되, 장표 원문의 톤과 핵심 표현은 바꾸지 않습니다.']
  ];

  /* 프로젝트 — 줄: [범위, 이름, 한 줄 결과, AI에게 맡긴 일, 제가 정한 기준, 결과] */
  const PRJ = [
    { key: 'lotte', name: '롯데시네마', id: 'lotte-cinema', type: '특별관 탐색 개선 기획 · 팀', rows: [
      ['리서치', '배경조사', '근거 카드 3개를 하룻밤에',
        '기사 · 공식 자료 조사, 홈페이지 데이터로 특별관 9종의 지점 수 집계',
        '출처가 있는 수치만 쓰고, 출처는 수치 바로 아래에 둡니다',
        '발표 근거 카드 3개, 특별관 9종 지점 수 직접 집계'],
      ['데이터 분석', '소셜 매트릭스', '리뷰 12,896건 → 부정 327건 매트릭스',
        '구글 · 애플 앱 리뷰 12,896건 수집과 분류, 18,671건 분류 규칙 다시 돌리기',
        '특별관을 고르는 순서(찾기 · 비교 · 예매)로 묶고, 앱 안에서 풀 수 있는 문제만 남깁니다',
        '부정 리뷰 327건 통합 매트릭스, 문제 정의 한 문장'],
      ['프로토타입', '기능 프로토타입', '팀 To-Be 프로토타입에 합쳐 배포',
        '매치 추천 · 스페셜관 칩 화면 시안과 클릭 프로토타입 작성, 팀 To-Be에 합쳐 배포',
        '디자인 시스템 값을 그대로 쓰고, 기존 화면 간격은 두고 새 기능 화면만 맞춥니다. 추가 요금은 강조하지 않습니다',
        '합본 프로토타입 배포, 테스트 케이스를 반영해 24차례 고침'],
      ['평가 웹 · 데이터', '사용성 평가 웹 제작', '미션 8개를 스스로 판정하는 평가 웹',
        '평가 웹 제작: 사전 질문 → 시나리오 안내 → 미션 8개(1부 · 2부) → 사후 설문. 미션마다 100초, 앱 상태를 읽어 끝났는지 자동 판정',
        '평가하는 것은 사람이 아니라 화면입니다. 참가자 부담은 최소로 하고, 지난 평가와 비교되게 미션 문장과 100초는 그대로 둡니다',
        '미션 8개 자동 종료 판정, 지난 결과를 남기려 새 주소로 배포'],
      ['평가 웹 · 데이터', '평가 데이터 관리', '지난 판 ↔ 최종 판 결과 비교',
        '응답을 서버 한곳에 저장하고, 결과 페이지에서 지난 판과 최종 판의 성공률 · 설문 · 2부에서 고른 관을 나란히 정리',
        '판정은 원래 판 기준으로 저장합니다. 지난 기록이 지워지지 않게 결과 페이지의 삭제 기능은 숨깁니다',
        '결과 페이지 하나로 판별 비교, 지난 참가자 기록 보존'],
      ['데이터 분석', '사용성 평가 분석', '영화 탐색 성공률 76% → 92%',
        '시선 · 녹화 영상 정리, 받아쓰기, 5명 × 7태스크 판정',
        '1 · 2차를 같은 판정표로 재고, 관찰한 사실과 해석은 나눕니다',
        '1차 → 3차 성공률 영화 탐색 76% → 92% · 예매 44% → 79%, 분석 스킬 316줄'],
      ['에이전트 활용', '발표 웹 장면 분업', '에이전트 15개 · 제작 10 · 검수 5',
        '최종 개선안 기능 10개의 발표 웹 장면(평가 수치 · 프로토타입 캡처)을 기능마다 에이전트 하나에 맡기고, 두 기능씩 묶어 다른 에이전트가 검수',
        '지침서와 본보기 장면 한 개를 먼저 만들어 같은 틀로 나오게 하고, 수치는 평가 원자료에서 다시 확인하게 합니다',
        '기능 10개 장면을 한 번에 완성, 검수 에이전트 5개가 숫자 · 문구 · 레이아웃 대조'],
      ['기획 문서', '장표 · 점검', '팀 양식 장표 약 110장',
        '팀 양식으로 장표 생성, 프로토타입을 직접 눌러 설계서와 대조',
        '피그마 양식의 실측값을 그대로 쓰고, 팀이 정한 최종본은 바꾸지 않습니다',
        '설계 대조 4장, 운영정의서 · 테스트 케이스 · 기능정의서 반영판']
    ] },
    { key: 'checkmate', name: 'CHECKMATE', id: 'portfolio-site', type: '포트폴리오 웹사이트 · 개인', rows: [
      ['리서치', '기획 조사', '채용 공고 21건 · 설문 11명 정리',
        '채용 공고와 설문 응답을 모아 기업이 포트폴리오에서 보는 것을 정리',
        '공고는 무작위 표본이 아니므로 비율이 아니라 건수로만 말합니다',
        '사이트 방향 「확인 · 함께 · 끝까지」의 근거'],
      ['기획 문서', '화면설계', '189장 → 47장',
        '완성된 사이트에서 장마다 필요한 재료를 뽑아 화면설계서 작성',
        '실무에서 그대로 쓰는 수준으로 만들고, 한 장으로 끝나는 내용은 한 장으로 합칩니다',
        '화면설계서 47장, 규칙서 1,659줄'],
      ['구현 · 배포', '웹 바이브 코딩', '커밋 223개',
        '정보구조대로 사이트를 코드로 구현하고 배포',
        '디자인 값은 한 파일에서만 정합니다(색 8 · 글자 7단 · 굵기 2단). 값의 가짓수는 늘리지 않습니다',
        '설계부터 배포까지 30일, 이후 수정까지 커밋 223개'],
      ['구현 · 배포', '화면 실측 · 점검', '머리띠 높이 차이의 원인 셋',
        '배포된 주소를 화면 폭마다 열어 높이 · 넘침을 재기',
        '「달라 보인다」는 눈대중으로 고치지 않고, 숫자로 잰 뒤 고칩니다',
        '80 · 72 · 80px의 원인 셋을 찾아 한 곳에서 수정, 화면 폭 8개 넘침 검사'],
      ['에이전트 활용', '사이트 개편 분업', '에이전트 16개 · 제작 7 · 검수 7',
        '글 · 디자인 · 웹 · 캡처를 에이전트에게 나눠 맡기고, 역할별 검수와 통합 검수를 따로 진행',
        '역할마다 규칙 파일을 먼저 쓰고, 확정한 사실은 한 파일에서만 읽게 합니다. 보여 줄 것과 배포는 제가 정합니다',
        '상세 다섯 쪽과 AI 쪽 시안을 동시에 만들고, 검수 7번으로 숫자 · 말투 · 그림을 대조'],
      ['구현 · 배포', '발표 웹 쇼잉', '체스 한 판으로 여는 발표',
        '블렌더로 체스판 렌더 영상, 발표용 웹 쇼잉 제작',
        '사이트 디자인 시스템을 그대로 쓰고, 한 화면에 한 메시지만 둡니다. 안 읽히는 영어 기보는 쓰지 않습니다',
        '발표 쇼잉, 프로젝트 상세에서 바로 재생'],
      ['기획 문서', '제출용 PDF', '포트폴리오 50장 · 장마다 웹 링크',
        '사이트 쪽을 PDF 장으로 옮기고 용량 줄이기',
        'PDF에서도 웹으로 바로 갈 수 있게 장마다 해당 쪽 링크를 답니다',
        '포트폴리오 50장, 제출 묶음 3.9MB']
    ] },
    { key: 'sync', name: "LET'S SYNC", id: 'dmd-graduation', type: '2026 졸업전시 웹 · 팀', rows: [
      ['프로토타입', '웹 콘텐츠 미리 보기', '바이브 코딩으로 먼저 띄워 확인',
        '팀이 만들 웹 콘텐츠를 코드로 먼저 띄워 실제 화면에서 확인',
        '디자인을 확정하기 전에 실제 화면 크기에서 어떻게 보이는지부터 봅니다',
        '확정 전에 콘텐츠 구성을 화면으로 확인'],
      ['기획 문서', '화면설계 기준 만들기', '규칙서 하나로 4벌',
        '화면설계서 양식을 규칙서(스킬)로 정리',
        '설명은 인터랙션만 쓰고, 웹과 모바일은 따로 두며, 실제 사이트를 기준으로 합니다. 고친 이유는 규칙으로 남깁니다',
        '규칙서 1,659줄 — 롯데시네마 · 졸업전시 · 포트폴리오 · CHECKMATE 설계서에 다시 씀'],
      ['기획 문서', '화면설계서 자동 생성', 'v0.9 55장',
        '완성된 사이트를 자동으로 캡처하고, 생성기로 장을 만들어 사이트 최종본과 대조',
        '사이트가 바뀌면 다시 캡처합니다. 문서가 사이트를 따라가야 합니다',
        '화면설계서 v0.9 55장'],
      ['기획 문서', '피그마 편집본', '팀이 고칠 수 있는 55장',
        'HTML 설계서를 피그마 오토레이아웃 장표로 변환',
        '캡처 이미지가 아니라 편집할 수 있는 레이어로 옮기고, 글자 겹침은 자동으로 맞춥니다',
        '피그마 편집본 55장']
    ] }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])).replace(/ · /g, '\u00A0· ');  /* 가운뎃점이 줄 맨 앞에 오지 않게 */
  const pad = (n) => String(n).padStart(2, '0');

  /* ── 01 범위 띠 ── */
  $('#ai-range').innerHTML = RANGE.map(([t, d], i) =>
    `<li style="--i:${i}"><i>${pad(i + 1)}</i><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join('');

  /* ── 02 다섯 단계 — 세로로 다섯 줄(누르지 않음). 습관이 가장 크고, 오른쪽은 실제 프롬프트만 ── */
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#ai-flow').innerHTML = STEPS.map(([t, s, h, d, p], i) => `<li style="--i:${i}">
    <div class="ai-fl__main"><p class="ai-fl__no">${pad(i + 1)}</p><p class="ai-fl__nm">${esc(t)}</p><h4 class="ai-fl__hb">${esc(h)}</h4>
      <p class="ai-fl__d">${esc(d)}</p><p class="ai-fl__use"><i>쓰는 곳</i>${esc(s)}</p></div>
    <div class="ai-fl__ev"><p class="ai-fl__k">실제 프롬프트</p><p class="ai-fl__q">「${esc(p)}」</p></div></li>`).join('');

  /* ── 프롬프트 네 칸 — HOW I PLAY 카드 한 장 ── */
  $('#ai-prompt').innerHTML = `<article class="ai-step ai-rv">
    <div><p class="ai-step__no">PROMPT</p><h4 class="ai-step__name">프롬프트는 네 칸으로</h4><p class="ai-step__lead">기준 칸은 언제나 제가 채웁니다</p><p class="ai-step__desc">무엇을 할지와 무엇으로 판단할지를 칸으로 나눠 씁니다. 다섯 단계의 프롬프트도 모두 이 네 칸으로 씁니다.</p></div>
    <ul>${ANAT.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('')}</ul></article>`;

  /* ── 03 기준 여섯 — 프롬프트는 같은 칸 아래에 그대로 ── */
  const rulesEl = $('#ai-rules'); // 2026-12-26 쪽에서 뺐다. 자리가 없으면 그리지 않는다
  if (rulesEl) rulesEl.innerHTML = RULES.map(([t, d, p], i) => `<article class="ai-card ai-rv">
    <p class="ai-card__no">${pad(i + 1)}</p><h4 class="ai-card__name">${esc(t)}</h4><p class="ai-card__body">${esc(d)}</p>
    <div class="ai-card__prompt"><p><span>실제 프롬프트</span>「${esc(p)}」</p></div></article>`).join('');

  /* ── 04 프로젝트별 — 위 탭으로 하나씩, 아래는 머리줄이 한 번뿐인 표 ── */
  const tabs = $('#ai-tabs');
  const panels = $('#ai-panels');
  tabs.innerHTML = PRJ.map((p, i) => `<button type="button" role="tab" id="tab-${p.key}" aria-controls="pp-${p.key}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(p.name)}<span>${p.rows.length}</span></button>`).join('');
  panels.innerHTML = PRJ.map((p, i) => `<div class="ai-pp" role="tabpanel" id="pp-${p.key}" aria-labelledby="tab-${p.key}" tabindex="0"${i ? ' hidden' : ''}>
    <div class="ai-pp__head"><div><h4>${esc(p.name)}</h4><p>${esc(p.type)}</p></div><a href="project-detail.html?project=${p.id}">프로젝트 보기 →</a></div>
    <table class="ai-tb"><thead><tr><th scope="col">AI에게 맡긴 일</th><th scope="col">제가 정한 기준</th><th scope="col">결과</th></tr></thead><tbody>
    ${p.rows.map(([ph, n, , a, m, o]) => `<tr><td><b><span class="ai-tb__ph">${esc(ph)}</span>${esc(n)}</b><small>${esc(a)}</small></td><td class="ai-tb__m">${esc(m)}</td><td class="ai-tb__o">${esc(o)}</td></tr>`).join('')}
    </tbody></table></div>`).join('');
  const tabBtns = [...tabs.children];
  const pick = (b, focus) => {
    tabBtns.forEach((x) => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    const pp = $('#' + b.getAttribute('aria-controls'));
    pp.classList.remove('is-in'); void pp.offsetWidth; pp.classList.add('is-in');
    if (focus) b.focus();
  };
  tabBtns.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); pick(tabBtns[(i + d + tabBtns.length) % tabBtns.length], true); }
    });
  });
  const reduce = RM;

  /* ── 왼쪽 목차 — 상세 쪽 목차와 같은 움직임: 지금 읽는 절이 진해지고 앞에 짧은 선 ── */
  const idx = [...document.querySelectorAll('#ai-index-nav a')];
  const secs = idx.map((a) => $(a.getAttribute('href')));
  const markIdx = () => {
    const line = innerHeight * 0.3; let cur = 0;
    secs.forEach((sec, i) => { if (sec.getBoundingClientRect().top <= line) cur = i; });
    idx.forEach((a, i) => { const on = i === cur; a.classList.toggle('is-active', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', markIdx, { passive: true }); markIdx();
  idx.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); secs[i].scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); history.replaceState(null, '', a.getAttribute('href')); }));

  /* ── 나타나기 — motion.css 와 같은 값. 한 덩이 안에서는 90ms 차례 ── */
  const root = document.documentElement;
  const els = [...document.querySelectorAll('.ai-rv, .ai-range, .ai-flow')];
  const order = new Map();
  els.forEach((el) => { const p = el.parentElement; const n = order.get(p) || 0; order.set(p, n + 1); el.style.setProperty('--reveal-delay', Math.min(n, 5) * 90 + 'ms'); });
  if (!root.classList.contains('js-motion') || reduce || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  els.forEach((el) => io.observe(el));
})();
