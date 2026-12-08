/* ══════════════════════════════════════════════════════════════
   역량 · 경험 — TOOL & AI 타일 + EXPERIENCE 타임라인
   메인(index.html) ABOUT 미리보기와 소개(about.html) SKILLS 가
   같은 내용을 써야 하므로 이 파일 하나로 두고 양쪽에서 불러온다.
   그릴 자리는 두 페이지 모두 #skill-list 다.

   2026-11-17  UX · UI RESEARCH · 협업 역량 두 장을 빼고 교내활동 · 경력사항을 넣음
   2026-11-18  번호 · 체스 말 그래픽 뺌, 줄을 HOW I PLAY 와 같은 칸 나눔으로

   2026-12-08 바뀐 것 (사용자 지정 · A안)
     회색 상자 네 장이 같은 무게라 어디부터 읽을지 몰랐다.
     성격이 다른 두 묶음으로 나눈다.
       위   TOOL & AI   도구 7개를 한 줄 타일로 — 이름은 크게, 쓰임은 한 줄
       아래 EXPERIENCE  교내활동과 경력을 시간 순서 한 줄기로 합치고
                        오른쪽에 교내 / 경력 꼬리표
     역할 단어(팀장)는 이름 옆 꼬리표로만 강조한다.
     경력 설명 문장은 짧은 낱말로 줄였다(이력서 원문은 그대로).
     옛 .skill-cards 격자 규칙이 닿지 않게 그릴 자리의 class 를 .sk 로 바꿔 단다.
     모양은 tokens.css 맨 뒤 `역량 · 경험` 절.
   ══════════════════════════════════════════════════════════════ */
const skillTools = [
  { group: 'TOOL', items: [
    { name: 'Figma', use: '와이어프레임 · 프로토타입 · 문서 제작' },
    { name: 'PowerPoint', use: '정보구조도 · 화면설계서 · 발표 장표' },
    { name: 'Excel', use: '사용성 평가 데이터 정리 · 설문 분석' },
  ] },
  { group: 'AI', items: [
    { name: 'Claude', use: 'AI 기반 장표 제작 · 웹 프로토타입 구현' },
    { name: 'ChatGPT', use: '리서치 보조 · 생성형 이미지 · 장표 제작' },
    { name: 'Gemini', use: '문서 요약 · 정보 비교' },
    { name: 'NotebookLM', use: '리서치 · 정보 문서화' },
  ] },
];

/* 시작한 때가 늦은 것부터. year 는 그 해의 첫 줄에만 보인다 */
const skillTimeline = [
  { year: '2026', when: '09', name: 'AI 동아리 AIM', use: '바이브 코딩 웹 제작', kind: '교내' },
  { year: '2026', when: '09', name: '2026 졸업작품 전시위원회 브랜딩팀', use: '브랜딩 기획 · 콘텐츠 · 운영 방향', kind: '교내' },
  { year: '2026', when: '07', name: '혁신지원사업 ESG RE:ACT', role: '팀장', use: 'AI 윤리 카드뉴스 제작', kind: '교내' },
  { year: '2026', when: '03', name: '기획 동아리 초안', use: '학과 SNS 카드뉴스 제작', kind: '교내' },
  { year: '2026', when: '01 – 03', name: 'yugen 잠실점', use: '매장 운영 · 고객 응대', kind: '경력' },
  { year: '2025', when: '09', name: '2025 졸업작품 전시회 전시팀', use: '전시 운영 지원', kind: '교내' },
  { year: '2025', when: '03 – 2026.07', name: '이마트 트레이더스 위례', use: '고객 응대 · 행사 운영', kind: '경력' },
];

const pad2 = (v) => String(v).padStart(2, '0');
/* 낱말 묶음이 줄 끝에서 ' · ' 로 끊기지 않게 — 묶음마다 줄바꿈 금지, 사이에서만 넘어간다 */
const segs = (t) => t.split(' · ').map((w) => '<span>' + w + '</span>').join(' · ');

const skillHost = document.querySelector('#skill-list');
if (skillHost) {
  let n = 0;
  const tools = skillTools.map((g) => `
    <div class="sk-group" style="--n:${g.items.length}">
      <p class="sk-group__k">${g.group}<span>${pad2(g.items.length)}</span></p>
      <ul class="sk-tiles">${g.items.map((t) => `
        <li class="sk-tile"><span class="sk-tile__no">${pad2(++n)}</span><b>${t.name}</b><span class="sk-tile__use">${segs(t.use)}</span></li>`).join('')}
      </ul>
    </div>`).join('');

  let lastYear = '';
  const rows = skillTimeline.map((r) => {
    const first = r.year !== lastYear;
    lastYear = r.year;
    return `
      <li class="sk-row${first ? ' is-first' : ''}">
        <span class="sk-row__year">${first ? r.year : ''}</span>
        <span class="sk-row__when">${r.when}</span>
        <span class="sk-row__name">${r.name}${r.role ? `<em>${r.role}</em>` : ''}</span>
        <span class="sk-row__use">${r.use}</span>
        <span class="sk-row__kind${r.kind === '경력' ? ' is-career' : ''}">${r.kind}</span>
      </li>`;
  }).join('');

  skillHost.className = 'sk';
  skillHost.innerHTML = `
    <section class="sk-blk" aria-label="도구와 AI">
      <h3 class="sk-blk__k">TOOL &amp; AI</h3>
      <div class="sk-groups">${tools}</div>
    </section>
    <section class="sk-blk" aria-label="교내활동과 경력">
      <h3 class="sk-blk__k">EXPERIENCE<span class="sk-legend"><i>교내</i><i class="is-career">경력</i></span></h3>
      <ol class="sk-tl">${rows}</ol>
    </section>`;
}
