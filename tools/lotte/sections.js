/* 절 짜임 — 원본 발표 웹의 위 메뉴(개요 · 리서치 · 문제 정의 · 목표 · 개선안 설계 · 검증 · 결론 · 회고)를 그대로 따른다.
   parts = 조각 이름(parts/<이름>.html · .css · .js). chips = 그 절에서 실제로 쓴 방법(메인 HOW I PLAY 칩과 이름을 맞춘다) */
module.exports=[
 {id:'s1',name:'프로젝트 개요',chips:['데스크리서치','시장 분석','경쟁사 분석'],parts:['overview','news','market']},
 {id:'s2',name:'리서치',chips:['필드리서치','사용자 인터뷰','소셜 매트릭스','1차 사용성 평가'],parts:['hook','research','quotes','ut1']},
 {id:'s3',name:'문제 정의',chips:['과업별 화면 분석','1차 결과 분석'],parts:['problems','result1']},
 {id:'s4',name:'목표',chips:[],parts:['goal']},
 {id:'s5',name:'개선안 설계',chips:['요구사항 정의','벤치마킹','To-Be 프로토타입'],parts:['design1','bench']},
 {id:'s6',name:'검증',chips:['2차 사용성 평가','최종 개선안','3차 사용성 평가'],parts:['ut2','result2','design2','asistobe','ut3','result3']},
 {id:'s7',name:'결론',chips:[],parts:['conclusion']},
 {id:'s8',name:'협업 방식',chips:['Decision Log','WBS','역할 분담','일정 관리'],parts:['collab']},
 {id:'s9',name:'회고',chips:[],parts:['retro']},
];
