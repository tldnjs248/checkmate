/* 프로젝트 상세 — 확정 원고(2026-10-21) 기준.
   섹션 = [앵커 id, 영문 레이블, 한글 제목, 이미지 배치, [본문 문단]]
   · 제목은 메인 페이지(app.js)와 같은 값을 쓴다(사용자 지정 — 메인 제목으로 통일).
   · 본문은 이미지 자리 위에 둔다. 더미 글자가 보이는 배치(process · evidence)는 쓰지 않는다. */
const projects = [
  {
    id:'korail-talk',number:'02',
    title:'코레일톡 | 사용자 검증을 통한 예약 승차권 조회 UX/UI 개선',
    summary:'흩어져 있던 예약 승차권 조회 기능을 한곳으로 모아, 탐색 시간을 24.5초에서 6.4초로 줄였습니다.',
    type:'UX 개선',period:'2026.03 — 07',
    call:'예약 승차권 조회의 정보 구조 문제를 확인하고 개선',
    role:'문헌 조사 · 사용성 평가 공동 설계 · 사용성 테스트 분석 · 개선안 설계',
    deliverable:'보고서 · 스토리보드',outputs:['report','storyboard'],
    /* 2026-11-18 (사용자 지정) 본문을 보고서 구조로 통째로 바꿨다.
       내용은 case-korail-talk.js, 생김새는 case.css, 조작은 case.js 가 맡는다.
       목차도 그 파일이 들고 온다(window.CASE_TOC).
       아래 sections 는 쓰이지 않지만, 보고서 글이 아직 없던 때의
       원고라서 지우지 않고 남겨 둔다. */
    report:true,
    sections:[
      ['opening','OPENING','프로젝트 개요','single',[
        '코레일톡에서 흩어져 있던 예약 승차권 조회 기능을 한곳으로 모아, 예매 이후의 흐름을 다시 설계한 프로젝트입니다.',
        '사용자는 승차권을 산 뒤에도 여러 기능과 화면을 오가며 예약 정보를 관리합니다. 그만큼 승차권 관리 경험의 중요성도 함께 커지고 있습니다.',
      ],['korail-talk-bg.jpg']],
      ['check','CHECK','처음 잡은 문제를 의심한 이유','single',[
        '팀이 처음 고른 문제는 좌석 자동배정이었습니다. 좌석을 고르지 않고 예매하면 안내 없이 자동 배정됩니다.',
        '다만 이 문제는 버튼과 안내 문구로 풀리는 크기였습니다. 예매 전반을 평가할 만한 문제가 아니라는 논의 끝에, 좌석 배정 이후의 흐름까지 평가 범위를 넓혔습니다.',
      ],['korail-talk-problem.jpg']],
      ['evidence','EVIDENCE','평가에서 나온 것','single',[
        '열차 조회부터 좌석 결제까지를 범위로 잡고 1차 사용성 평가를 진행했습니다.',
        '참가자 중 3명이 자동 좌석 배정 때문에 원하는 좌석을 한 번에 예약하지 못했고, 그중 2명은 예약된 승차권을 찾는 데 헤맸습니다.',
      ],['korail-talk-paths.jpg']],
      ['finding','FINDING','길이 갈린 이유','single',[
        '원인을 세 가지로 짚었습니다. 기능의 위치를 외워야 하고, 메뉴 이름이 기대와 다르고, 찾는 동안 10분 결제 기한이 지나갑니다.',
        '특정 화면의 문제가 아니라 정보구조의 문제였습니다. 개선 대상을 좌석 자동배정에서 예약 승차권 조회로 바꿨습니다.',
      ],['korail-talk-heuristic.png']],
      ['move','MOVE','어디에 모을 것인가','single',[
        '모으기로 했다면 다음 질문은 \u0027어디에\u0027입니다. 같은 문제를 푼 네 서비스를 벤치마킹했습니다.',
        'SRT 는 승차권 확인 기능을 하단 탭에 고정했고, 티머니GO 는 예약과 결제를 한 내역으로 묶었습니다. 사용자가 이미 찾으러 가는 자리, \u0027나의 티켓\u0027으로 모으기로 했습니다.',
      ],['korail-talk-bench.png']],
      ['build','BUILD','화면으로 옮기기','single',[
        '장바구니와 예약 승차권 조회를 \u0027나의 티켓\u0027으로 합치고, 중복되던 결제 버튼을 하나로 줄였습니다.',
        '하단에 떨어져 있던 장바구니는 상단 탭으로 올렸습니다. 예약과 관련된 일이 한 영역에서 끝나게 했습니다.',
      ],['korail-talk-merge.jpg']],
      ['checkmate','CHECKMATE','다시 재보기','pair',[
        '같은 과업으로 2차 평가를 했습니다. 예약 내역을 찾는 시간이 24.5초에서 6.4초가 됐습니다.',
        '더 중요한 것은 경로입니다. 대부분의 참가자가 같은 길로 갔습니다. 구조가 사람 머릿속에서 하나로 연결됐다는 뜻입니다.',
      ],['korail-talk-result.png','korail-talk-quant.png']],
    ]
  },
  {
    id:'mould',number:'04',
    title:'MOULD | 공간을 개인화하는 몰입형 미디어 기반 주거 경험 서비스',
    summary:'사용자 요구와 기술의 적용 · 운영 조건을 함께 검토해 개인화 주거 서비스의 구조를 설계했습니다. 서비스 콘셉트를 공간별 경험과 태블릿 UX, 영상 시나리오로 연결해 구현 가능성과 전달력을 갖춘 제안으로 구체화했습니다.',
    type:'영상 기획 · 서비스 기획 · 브랜드 / 경험',period:'2026.03 — 07',
    call:'화려한 기술, 보여지는 것뿐만 아니라 적용 가능성 · 운영 지속성을 고려한 설계',
    role:'팀장 · 배경 조사 · 서비스 구조 설계 · 공간 경험 · 영상 시나리오',
    deliverable:'기획서 · 영상',outputs:['plan'],
    /* 2026-11-18 본문을 보고서 구조로 — 내용과 목차는 case-mould.js 가 들고 온다 */
    report:true,
    sections:[
      ['opening','OPENING','프로젝트 개요','wide',[
        '인테리어를 바꾸지 않고 상황에 따라 공간의 분위기를 바꾸는 주거 서비스입니다. 팀장으로 조사부터 서비스 구조와 영상 시나리오까지 맡았습니다.',
      ]],
      ['check','CHECK','무엇을 바꾸고 싶어 하는가','pair',[
        '주거 · 공간 · 미디어 트렌드를 조사했습니다. 사람들은 집을 고치고 싶은 것이 아니라 그날의 기분에 맞는 공간을 원했습니다.',
        '그래서 이 서비스를 미디어 감상이 아니라 생활 장면과 이어지는 경험으로 정의했습니다.',
      ]],
      ['condition','CONDITION','화려한 기술을 버린 자리','asymmetric',[
        '처음에는 시각적으로 화려한 기술도 검토했습니다. 그런데 공간마다 콘텐츠를 따로 만들어야 하거나 계속 손봐야 한다면, 제안서 안에서만 작동합니다.',
        '팀장으로서 기준을 바꾸자고 했습니다. 화려함이 아니라 적용 가능성과 운영 지속성입니다.',
      ]],
      ['move','MOVE','좁히고 나서 보인 것','wide',[
        '그 기준으로 기술을 견주어 LED 와 빔프로젝터로 좁혔습니다. 범위가 줄자 서비스의 중심이 분명해졌습니다.',
        '공간을 꾸미는 서비스가 아니라, 공간의 상태를 바꾸는 서비스입니다.',
      ]],
      ['build','BUILD','공간 · 태블릿 · 영상','pair',[
        '사용자 요구를 공간별 룸 콘셉트와 이용 시나리오로 옮겼습니다. 태블릿에서 고르면 공간이 따라 바뀌는 흐름을 설계했습니다.',
        '영상은 서비스의 가치와 이용 흐름이 장면의 순서로 전달되도록 스토리보드를 썼습니다.',
      ]],
      ['mate','MATE','영상팀과 나눈 일','pair',[
        '영상의 완성도와 연출은 영상 디자이너가 맡았습니다. 저는 어떤 장면을 어떤 순서로 보여줄지를 정했습니다.',
        '공간에서 겪을 경험과 영상이 말하는 것이 어긋나지 않도록 함께 맞췄습니다.',
      ]],
      ['checkmate','CHECKMATE','기획 결과','wide',[
        '공간 · 태블릿 · 영상이 하나로 이어지는 서비스 기획을 완성했습니다.',
        '커뮤니케이션 국제 어워드 디지털미디어디자인 부문 특별상을 받았습니다.',
      ]],
    ]
  },
  {
    id:'lotte-cinema',number:'01',
    title:'롯데시네마 | 특별관 탐색 경험 개선',
    summary:'롯데시네마의 특별관을 더 쉽고 편하게 선택할 수 있도록 예매 흐름을 개선한 프로젝트입니다.',
    type:'UX 개선',period:'2026.09 — 12',
    call:['결제 개선','특별관 탐색'],
    role:'일정 관리 · 사용성 평가 · 요구사항 정의 · 프로토타입 · 화면설계서',
    deliverable:'제안서 · 스토리보드',outputs:['proposal','storyboard'],
    report:true,
    sections:[
      ['opening','OPENING','프로젝트 개요','single',[
        '특별관을 고르는 일이 왜 어려운지 확인하고, 영화를 찾는 일부터 예매까지를 하나의 흐름으로 다시 설계한 프로젝트입니다.',
        '영화관은 특별관과 공연 · 체험 콘텐츠로 관람 경험을 넓히고 있습니다. 앱의 탐색 구조만 그 변화를 따라가지 못하고 있었습니다.',
      ],['lotte-cinema-issues.jpg']],
      ['check','CHECK','범위를 좁힌 근거','wide',[
        '처음 범위에는 결제도 있었습니다. 그런데 결제의 해결책은 정책과 시스템에 달려 있어 화면으로 바꿀 것이 없었습니다. 결제를 범위에서 덜어냈습니다.',
        '대신 특별관을 골랐습니다. 관객은 줄어드는데 특수상영 매출만 늘고 있습니다. 회사가 가려는 곳과 사용자가 원하는 것이 같은 자리를 가리켰습니다.',
      ],['lotte-cinema-market-1.png','lotte-cinema-market-2.png','lotte-cinema-market-3.png']],
      ['evidence','EVIDENCE','1차 사용성 평가','pair',[
        '앞서 찾은 문제들을 검증하려고 영화 탐색 · 관람 장소 비교 · 특별관 비교 · 상영시간 선택 · 좌석 선택을 시나리오에 담아 1차 사용성 평가를 계획했습니다.',
        '결과는 한 방향을 가리켰습니다. 사용자는 목적에 맞게 탐색하는 방법과, 특별관의 차이를 이해할 방법을 필요로 했습니다.',
      ],['lotte-cinema-tasktime.jpg','lotte-cinema-success.jpg']],
      ['finding','FINDING','불편의 원인','single',[
        '불편의 원인은 특별관 비교 · 영화 탐색 · 영화관 탐색, 세 가지로 나눌 수 있었습니다.',
        '특별관은 차이를 견줄 수 없었고, 영화는 찾을 도구가 없었으며, 영화관은 지역 이름으로 찾을 수 없었습니다.',
      ],['lotte-cinema-finding.png']],
      ['move','MOVE','요구사항으로 정의하기','pair',[
        '문제를 문장으로만 두면 사람마다 다르게 읽습니다. 데스크리서치부터 사용성 평가까지 모은 근거를 하나씩 요구사항으로 옮겨 적었습니다.',
        '요구사항마다 어떤 증거에서 나왔는지, 누구의 요구인지, 무엇으로 확인할 것인지를 같이 적었습니다. 여덟 건에 우선순위를 매겨 세 가지 기능 방향으로 묶었습니다.',
      ],['lotte-cinema-req.jpg','lotte-cinema-dir.jpg']],
      ['build','BUILD','일곱 가지 기능과 화면','pair',[
        '세 방향을 일곱 가지 기능으로 나누고, 각각 어느 화면에서 어떻게 쓰이는지까지 정했습니다.',
        '사용자마다 예매를 시작하는 자리가 다릅니다. 영화부터 · 영화관부터 · 관람 목적부터, 세 출발점이 서로 다른 길로 시작해 공통 예매 단계에서 만나게 했습니다.',
      ],['lotte-cinema-features.jpg','lotte-cinema-scenario.jpg']],
      ['current','CURRENT POSITION','현재 단계','single',[
        '요구사항과 정보구조를 마치고 프로토타입을 만들고 있습니다.',
        '개선 후 수치는 같은 과업과 조건으로 2차 평가를 마친 뒤 이 자리에 넣습니다.',
      ]],
    ]
  },
  {
    id:'dmd-graduation',number:'03',
    /* 2026-11-23 보고서판으로 — 내용과 목차는 case-dmd-graduation.js 가 들고 온다.
       아래 sections 는 보고서판에서 쓰이지 않지만, case 파일을 못 불러왔을 때의
       대비책으로 남겨 둔다 (addJS 의 onerror 가 rv-js 를 걷어낸다) */
    report:true,
    title:"Delight Insight 2026 | LET'S SYNC 브랜딩",
    summary:'주제를 회의실에서 정하지 않고 졸업생에게 물어, 전시 현장과 웹을 잇는 관람 경험으로 옮겼습니다.',
    type:'브랜드 / 경험',period:'2026.09 — 12',
    role:'공동 기획 · 관람객 조사 · 콘텐츠 구조 · 화면설계 · 카피라이팅',
    deliverable:'기획서 · 스토리보드',outputs:['plan','storyboard'],
    sections:[
      ['opening','OPENING','프로젝트 개요','single',[
        '계원예술대학교 디지털미디어디자인과 2026 졸업전시의 브랜딩입니다. 기획 · 디자인 · 개발 8명이 모인 팀에서 공동 기획자를 맡았습니다.',
        '전시의 주제를 정하는 일부터 시작했습니다.',
      ],['dmd-graduation-theme.jpg']],
      ['check','CHECK','주제를 어디서 찾을까','single',[
        '주제를 회의실에서 정하면 우리 생각이 됩니다. 졸업생에게 직접 물었습니다.',
        '열흘 동안 받은 답에서 한 가지가 반복됐습니다. 혼자 할 때와 같이 할 때의 결과가 달랐다는 이야기였습니다.',
      ],['dmd-graduation-survey.jpg']],
      ['finding','FINDING','세 낱말로 줄이기','single',[
        '답을 셋으로 줄였습니다. 서로 다르다는 것(개성), 그래서 끌린다는 것(연결), 만나면 없던 것이 생긴다는 것(생성).',
        'SYNC 를 \u0027맞추는 것\u0027이 아니라 \u0027당겨서 새로 만드는 것\u0027으로 정의했습니다. 전시의 모든 매체가 이 정의를 따릅니다.',
      ],['dmd-graduation-keywords.jpg']],
      ['move','MOVE','관람객이 한 종류가 아니다','single',[
        '전시에 오는 사람은 셋입니다. 짧게 참여하고 기록을 남기고 싶은 재학생, 학과를 알아보려는 입시생, 관심 작품만 효율적으로 보려는 외부 관람객입니다.',
        '셋이 원하는 것을 탐색 · 참여 · 기록으로 나누고, 각각에 맞는 길을 따로 두었습니다.',
      ],['dmd-graduation-users.jpg']],
      ['build','BUILD','구조에서 화면까지','pair',[
        '웹은 두 갈래입니다. 이야기를 따라 읽는 길은 메인에, 작품을 찾는 길은 PROJECT 와 STUDENT 에 두었습니다.',
        '학생 113명과 17개 팀을 직군으로 거르고 이름으로 찾게 했습니다. 현장은 포스터 리플렛 · 동선 안내 · 영수증 사진기로, 온라인에서 시작한 탐색이 전시장까지 이어지게 했습니다.',
      ],['dmd-graduation-profile.jpg','dmd-graduation-team.jpg']],
      ['mate','MATE','직군 간 조율','single',[
        '8명의 의견이 여러 경로로 들어왔습니다. 다 반영하면 방향이 흐트러지고, 하나만 고집하면 각자의 요구가 빠집니다.',
        '바로 반영할 것과 다 같이 정할 것을 갈랐습니다. 앞의 것은 그날 처리하고, 뒤의 것은 회의 안건으로 올려 담당과 다음 작업까지 정했습니다.',
      ],['dmd-graduation-offline.jpg']],
      ['current','CURRENT POSITION','현재 단계','single',[
        '브랜드 방향과 웹 구조를 마치고 전시 웹사이트를 만들고 있습니다.',
        '최종 결과는 전시가 끝난 뒤 확정된 범위만 더합니다.',
      ],['dmd-graduation-motif.jpg']],
    ]
  },
  {
    id:'portfolio-site',number:'05',
    title:'CHECKMATE | 포트폴리오 웹사이트 기획·제작',
    summary:'기획 역량과 일하는 방식이 드러나도록 구성부터 매체까지 직접 정하고, AI 와 나눠 만들어 배포까지 끝낸 프로젝트입니다.',
    type:'AI · 브랜드 / 경험',period:'2026.09 — 12',
    role:'콘셉트 기획 · 정보구조 · 화면설계 · 콘텐츠 작성 · AI 협업 설계 · 구현',
    deliverable:'스토리보드',outputs:['storyboard'],
    /* 2026-11-27 보고서판으로 — 내용과 목차는 case-portfolio-site.js 가 들고 온다.
       절 순서는 사용자 지정(2026-11-26) "중요한 게 위로. 역량 > ai > 설계" 를 따라
       AI 활용을 설계 앞 네 번째 절로 올렸다. 이 쪽은 사진을 쓰지 않는다 —
       정보구조도 · 디자인 가이드를 case.css §41 부품으로 직접 그렸다. */
    report:true,
  }
];

const params=new URLSearchParams(location.search);const id=params.get('project')||'korail-talk';const index=Math.max(0,projects.findIndex(project=>project.id===id));const project=projects[index];const previous=projects[(index-1+projects.length)%projects.length];const next=projects[(index+1)%projects.length];
/* 쪽마다 레이아웃을 따로 시험할 수 있게 프로젝트 id 를 html 에 단다 (2026-12-02 · 코레일톡 가운데 정렬 시험) */
document.documentElement.dataset.project=project.id;
/* 커버 이미지가 있는 프로젝트 — 파일은 images/<id>-band.jpg
   2026-11-18 (사용자 지정) 커버 칸은 18:7(1440x560) 이다.
   띠 사진도 전부 18:7 로 다시 만들어서 한 군데도 잘리지 않는다. */
const COVER=new Set(['lotte-cinema','korail-talk','mould','dmd-graduation']);
if(COVER.has(project.id)){const c=document.querySelector('#detail-cover');c.className='detail-cover has-image';c.innerHTML=`<img src="images/${project.id}-band.webp?v=219" alt="" decoding="async">`;}
else{/* 2026-12-08 QA — 커버 사진이 없는 프로젝트(CHECKMATE)는 '이미지 준비 중' 대신 다른 프로젝트 카드(.op-ph)와 같은 검정 이름 판 */const c=document.querySelector('#detail-cover');c.className='detail-cover is-mark';c.innerHTML=`<span>${project.title.split('|')[0].trim()}</span>`;}
document.querySelector('#project-number').textContent=project.number;document.querySelector('#detail-title').textContent=project.title;document.querySelector('#detail-summary').textContent=project.summary;document.title=`${project.title} — SIWON JOO`;
/* 산출물 — 2026-11-20 프로젝트마다 실제 파일을 붙였다 (docs/).
   파일이 없는 종류는 단추를 아예 그리지 않는다. 눌러도 아무 일 없는 단추는 두지 않는다.
   2026-12-13 (사용자 지정) 보고서 · 기획서 · 기획안도 새 창 대신 화면설계서와 같은 뷰어(#sdv)로 연다.
   쪽 그림은 images/docs/<키>/p001.webp …(PDF 를 쪽마다 그려 둔 것), 뷰어 위 띠에서 원본 PDF 를 받는다.
   화면설계서 그림이 상세 본문에 있는 프로젝트(CASE_SD)는 dir 없이 'sd' 키로 둔다.
   세로로 긴 한 장 문서는 scroll:true 로 세로로 읽는다(지금은 쓰는 곳 없음 — 롯데시네마 기획안을 36쪽 판으로 바꿈, 2026-12-13). */
const DOC={
  'korail-talk':[{label:'보고서 보기',key:'report',title:'보고서',dir:'korail-report',n:21,file:'docs/코레일톡_예약관리_개선보고서.pdf?v=2'},
                 {label:'화면설계서 보기',key:'sd',title:'화면설계서',file:'docs/코레일톡_예약승차권조회_화면설계서.pdf'}],
  /* 2026-11-23 웹 쇼잉 — 실제로 돌아가는 사이트라 문서 단추와 테두리로 구분한다 */
  'mould':[{label:'기획서 보기',key:'plan',title:'기획서',dir:'mould-plan',n:26,file:'docs/MOULD_공간경험_서비스기획서.pdf'},
           {label:'웹 쇼잉 보러가기',href:'https://busy-venus-155131.framer.app/',live:true}],
  /* 2026-12-27 (사용자 지정) 프로젝트 요약 4장(16:9, 바탕화면 Claude/프로젝트/포트폴리오_취업/02_디자인/포트폴리오_요약/롯데시네마) — 기획안 단추 왼쪽 */
  'lotte-cinema':[{label:'프로젝트 요약 미리보기',key:'summary',title:'프로젝트 요약',dir:'lotte-summary',n:4,file:'docs/롯데시네마_프로젝트요약.pdf'},
                  {label:'기획안 보기',key:'plan',title:'기획안',dir:'lotte-plan',n:36,file:'docs/롯데시네마_특별관개선_기획안.pdf'}],
  /* 2026-12-09 (사용자 지정) CHECKMATE — 기말평가 최종 결과보고서 66장(원본 30MB → 쪽마다 그림으로 다시 그려 5.5MB) */
  'portfolio-site':[{label:'기획안 보기',key:'plan',title:'기획안',dir:'checkmate-plan',n:66,file:'docs/CHECKMATE_포트폴리오웹사이트_기획안.pdf?v=1'},
                    {label:'화면설계서 보기',key:'sd',title:'화면설계서',file:'docs/CHECKMATE_포트폴리오웹_화면설계서.pdf'}],
  /* 2026-11-21 LET'S SYNC — 원본이 65MB · 74MB 라 쪽마다 그림으로 다시 그려 줄였다 */
  'dmd-graduation':[{label:'기획서 보기',key:'plan',title:'기획서',dir:'sync-plan',n:72,file:'docs/LETSSYNC_졸업전시브랜딩_기획서.pdf'},
                    {label:'화면설계서 보기',key:'sd',title:'화면설계서',dir:'sync-sd',n:80,file:'docs/LETSSYNC_졸업전시웹_화면설계서.pdf'},
                    {label:'웹 쇼잉 보러가기',href:'https://www.digital-media.kr/degreeshow/2026/',live:true}]
};
const docs=DOC[project.id]||[];
/* case.js 가 읽는 뷰어 목록 — 쪽 그림 주소를 여기서 만든다. 'sd' 에 dir 이 없으면 case.js 가 CASE_SD 를 붙인다 */
window.CASE_DOCS={};
docs.filter(d=>d.key).forEach(d=>{window.CASE_DOCS[d.key]={title:d.title,file:d.file,scroll:!!d.scroll,
  pages:d.dir?Array.from({length:d.n},(_,i)=>({title:'',src:`images/docs/${d.dir}/p${String(i+1).padStart(3,'0')}.webp`})):null}});
document.querySelector('#project-docs').innerHTML=docs
  .map(d=>d.key
    /* 뷰어 단추 — case.js 가 [data-doc] 을 모두 찾아 여는 동작을 붙인다 */
    ?`<button class="report-button" type="button" data-doc="${d.key}">${d.label}</button>`
    :`<a class="report-button live" href="${d.href}" target="_blank" rel="noopener">${d.label} <i aria-hidden="true">↗</i></a>`)
  .join('');
if(!docs.length)document.querySelector('#project-docs').hidden=true;
/* 핵심 판단 — 근거로 방향을 바꾼 프로젝트에만 노출한다 */
document.querySelector('#project-facts').innerHTML=`<div><dt>프로젝트 유형</dt><dd>${project.type}</dd></div><div><dt>기간</dt><dd>${project.period}</dd></div>${project.call?`<div class="fact-call"><dt>핵심 판단</dt><dd>${typeof project.call==='string'?project.call:`<span class="call-from">${project.call[0]}</span><span class="call-arrow" aria-hidden="true">→</span><span class="call-to">${project.call[1]}</span>`}</dd></div>`:''}<div><dt>담당 범위</dt><dd>${project.role}</dd></div><div><dt>산출물</dt><dd>${project.deliverable}</dd></div>`;
/* 이미지 자리 — 더미 글자가 보이지 않는 세 가지만 쓴다 */
/* 이미지 자리 — 오류 화면이 아니라 준비 중인 자리임이 읽히도록 안내를 함께 둔다 */
const ph=(cls,label)=>`<div class="${cls} placeholder"><span class="ph-label">${label}</span><span class="ph-note">이미지 준비 중입니다</span></div>`;
/* .section-visual 은 제목 · 본문과 같은 열에서 시작하기 위한 껍데기다 */
/* 장표 그림의 본디 크기 — 자리를 미리 잡아 글이 밀리지 않게 한다.
   장표마다 잘린 높이가 달라서 하나의 비율로 묶을 수 없다 */
const CASE_SIZE={'korail-talk-bg.jpg':[1500,474],'korail-talk-problem.jpg':[1500,622],'korail-talk-paths.jpg':[1500,532],'korail-talk-merge.jpg':[1500,621],'korail-talk-result.png':[1500,663],'korail-talk-quant.png':[1500,681],'lotte-cinema-issues.jpg':[1474,514],'lotte-cinema-finding.png':[1364,490],'lotte-cinema-scenario.jpg':[1500,316],'lotte-cinema-features.jpg':[1490,434],'lotte-cinema-req.jpg':[1500,674],'lotte-cinema-dir.jpg':[1500,569],'lotte-cinema-tasktime.jpg':[1500,657],'lotte-cinema-success.jpg':[1500,657],'dmd-graduation-theme.jpg':[1500,842],'dmd-graduation-survey.jpg':[1500,608],'dmd-graduation-keywords.jpg':[1500,579],'dmd-graduation-users.jpg':[1500,559],'dmd-graduation-offline.jpg':[1500,752],'dmd-graduation-profile.jpg':[1500,846],'dmd-graduation-team.jpg':[1500,847],'dmd-graduation-motif.jpg':[1500,544],'korail-talk-heuristic.png':[684,504],'korail-talk-bench.png':[1500,295],'lotte-cinema-market-1.png':[412,630],'lotte-cinema-market-2.png':[394,630],'lotte-cinema-market-3.png':[508,630]};
/* 장표 그림이 있으면 자리표시 대신 그림을 넣는다. 없으면 그대로 자리표시가 남는다 */
const slot=(label,file)=>{
  if(!file)return ph('',label);
  const z=CASE_SIZE[file];
  const wh=z?' width="'+z[0]+'" height="'+z[1]+'"':'';
  return `<figure class="case-figure"><img src="images/case/${file}"${wh} alt="" loading="lazy" decoding="async"></figure>`;
};
const visual=(kind,imgs)=>{const g=imgs||[];return `<div class="section-visual">${
  kind==='single'
  ?`<div class="visual-single">${slot('프로젝트 이미지',g[0])}</div>`
  :kind==='pair'
  ?`<div class="visual-pair">${slot('설계 화면 1',g[0])}${slot('설계 화면 2',g[1])}</div>`
  :kind==='asymmetric'
  ?`<div class="visual-asymmetric">${slot('조사 · 분석 자료',g[0])}${slot('상세 이미지',g[1])}</div>`
  :`<div class="visual-wide">${slot('프로젝트 이미지 1',g[0])}${slot('프로젝트 이미지 2',g[1])}${slot('프로젝트 이미지 3',g[2])}</div>`
}</div>`;};
/* ── 본문 ──────────────────────────────────────────────────────
   두 가지 중 하나로 그린다.
     보고서판 (project.report 가 true 일 때)
       같은 이름의 본문 파일 case-<id>.js 를 불러 통째로 넣는다.
       그 파일이 내놓는 것 두 가지
         window.CASE_PAGE  본문 마크업 한 덩이
         window.CASE_TOC   [[앵커, 절 이름], …] — 왼쪽 목차가 이것을 쓴다
       본문 · 생김새 · 조작 세 파일이 커서 이 프로젝트일 때만 불러온다.
     원고판
       아래 sections 를 제목 + 문단 + 이미지 자리로 편다.
   부품과 규칙은 tools/case/PARTS.md · AGENT.md 에 적어 두었다.      */
const headEl=document.querySelector('#detail-sections');
const navEl=document.querySelector('#section-nav');
const V=(document.querySelector('script[src^="project-detail.js"]')||{}).src||'';
const ver=(V.split('?v=')[1]||'').split('&')[0]||'';
const q=ver?'?v='+ver:'';

const addCSS=(href)=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l);};
const addJS=(src,then)=>{const s=document.createElement('script');s.src=src;s.onload=then||null;s.onerror=()=>{document.documentElement.classList.remove('rv-js');};document.head.appendChild(s);};

const paintTOC=(rows)=>{navEl.innerHTML=rows.map(([anchor,name],i)=>`<a href="#${anchor}" class="${i===0?'is-active':''}">${String(i+1).padStart(2,'0')}　${name}</a>`).join('');};
/* 목차 글자를 따라다니게 한다 — 보고서판은 .st, 원고판은 .case-section 이 절이다 */
const spy=(selector)=>{const links=[...navEl.querySelectorAll('a')];
  const watcher=new IntersectionObserver(rows=>{const top=rows.filter(r=>r.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!top)return;
    links.forEach(link=>link.classList.toggle('is-active',link.getAttribute('href')===`#${top.target.id}`));},{rootMargin:'-15% 0px -65% 0px',threshold:[0,.2,.5]});
  document.querySelectorAll(selector).forEach(section=>watcher.observe(section));};

if(project.report){
  /* 숨기는 일을 CSS 가 먼저 하도록 표시부터 붙인다 — 글이 보였다 사라지지 않는다.
     움직임을 줄이도록 설정한 사람에게는 붙이지 않는다(case.js 도 같은 규칙) */
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rv-js');
  setTimeout(()=>{if(!window.__case)document.documentElement.classList.remove('rv-js');},3000);
  addCSS('case.css'+q);
  addJS('case-'+project.id+'.js'+q,()=>{
    headEl.className='detail-sections kc';
    headEl.innerHTML=window.CASE_PAGE||'';
    /* 목차는 본문 파일이 들고 온다. 없으면 절에서 직접 읽어 만든다 */
    paintTOC(window.CASE_TOC||[...headEl.querySelectorAll('.st')].map(s=>[s.id,(s.querySelector('.st-n')||{}).textContent||s.id]));
    spy('.kc .st');
    /* 메인 HOW I PLAY 칩에서 #s2 같은 섹션 주소로 들어오면, 본문을 그린 뒤 그 섹션 제목으로 옮긴다.
       위에서 사진이 늦게 들어오면 자리가 밀리므로 한 번 더 맞춘다 */
    if(location.hash){const go=()=>{const s=document.getElementById(location.hash.slice(1));if(!s)return;const t=s.querySelector('.st-h,.st-n')||s;scrollTo(0,t.getBoundingClientRect().top+scrollY-120);};requestAnimationFrame(go);setTimeout(go,700);}
    addJS('case.js'+q);
  });
}else{
  headEl.innerHTML=project.sections.map((section,i)=>`<section class="case-section" id="${section[0]}"><div class="section-heading"><h2><em><b>${String(i+1).padStart(2,'0')}</b>${section[1]}</em>${section[2]}</h2><div class="section-body">${section[4].map(para=>`<p>${para}</p>`).join('')}</div></div>${visual(section[3],section[5])}</section>`).join('');
  paintTOC(project.sections.map(section=>[section[0],section[2]]));
  spy('.case-section');
}
/* 하단 다른 프로젝트 — 카드형 (2026-12-07 사용자 지정, 참고 genchsoy "Other Projects").
   사진은 목록 페이지와 같은 규칙: 4:3 으로 따로 만든 -card 가 있으면 그것, 없으면 -wide. 사진이 없는 프로젝트는 글자 판 */
const OP_IMG={'korail-talk':'card','dmd-graduation':'card','lotte-cinema':'card','mould':'wide'};
document.querySelector('#other-projects-list').innerHTML=projects
  .filter(item=>item.id!==project.id)
  .map(item=>{
    const name=item.title.split('|')[0].trim();
    const media=OP_IMG[item.id]?`<img src="images/${item.id}-${OP_IMG[item.id]}.webp?v=218" alt="" loading="lazy" decoding="async">`:`<span class="op-ph">${name}</span>`;
    return `
    <article class="op-card">
      <a class="op-link" href="project-detail.html?project=${item.id}" aria-label="${name} 상세 페이지로 이동">
        <span class="op-media">${media}</span>
        <span class="op-meta"><span class="op-tags">${item.type.split(' · ').map(cat=>`<span>${cat}</span>`).join('')}</span><span class="op-year">${item.period}</span></span>
        <span class="op-name"><b>${name}</b><i aria-hidden="true">↗</i></span>
        <span class="op-desc">${item.summary}</span>
      </a>
    </article>`;}).join('');
const topButton=document.querySelector('#top-button');topButton.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));const updateTopButton=()=>topButton.classList.toggle('is-visible',scrollY>700);addEventListener('scroll',updateTopButton,{passive:true});updateTopButton();
