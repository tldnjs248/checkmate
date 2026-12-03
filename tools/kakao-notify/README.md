# 포트폴리오 문의 → 카카오톡 알림 연결 (2026-12-03)

사이트 문의 폼(contact.js)이 보낸 내용을 Google Apps Script(Code.gs)가 받아
**내 카카오톡 「나와의 채팅」**과 **내 메일**로 넘긴다. 비밀 값(카카오 키 · 토큰)은 이 저장소에 없다 —
Apps Script 의 스크립트 속성이나, 저장소에 올리지 않는 `Config.gs` 에만 둔다.

## 지금 상태
- Apps Script 프로젝트 「포트폴리오 알림」 — clasp 로 만들고 배포(2026-12-03)
- 배포 ID `AKfycbxibC7xiyRtVj_ahQyJJ4R53KLpp8OJ4araP-PEdcCxb4_cq9AZr47hNZZWu0WAud7M`
- 웹 앱 주소 `https://script.google.com/macros/s/<배포 ID>/exec` — 카카오 Redirect URI 와 `contact.js` ENDPOINT 에 같은 값

## 처음 연결
1. **카카오 디벨로퍼스** → 앱 추가 → 플랫폼 Web 도메인 `https://tldnjs248.github.io` → 카카오 로그인 ON →
   동의항목 「카카오톡 메시지 전송」 선택 동의 → Redirect URI 에 웹 앱 주소 등록 → REST API 키 복사
2. `Config.gs`(저장소 밖) 에 `var CONFIG = { KAKAO_REST_KEY: '…', REDIRECT_URI: '<웹 앱 주소>' };` 를 쓰고 push · 같은 배포 ID 로 다시 배포
3. 웹 앱 주소 뒤에 `?connect=1` 을 붙여 연다 → (처음이면 구글 권한 허용) → 「카카오로 연결하기」 → 동의
   → 「연결 완료」 + 카톡 시험 한 통. 매일 09시 토큰 갱신 트리거도 이때 저절로 걸린다.
4. `contact.js` 의 `ENDPOINT` 에 웹 앱 주소를 넣고 판 번호를 올려 배포한다.
   비어 있으면 폼은 꺼지고 메일 링크가 예전처럼 메일 앱을 연다.

## clasp 로 다시 배포
```
clasp push -f
clasp deploy -i <배포 ID> -d "설명"     # 주소는 그대로, 새 버전만 올라간다
```
편집기에서 고칠 때도 **배포 → 배포 관리 → 수정 → 새 버전** 을 해야 반영된다.

## 막힐 때
- 시험 톡이 안 온다 → Apps Script 왼쪽 「실행」 기록에서 `카카오 전송 실패` 로그 확인
  - `-402` / insufficient scopes: 동의항목 talk_message 를 켜고 다시 연결
  - `KOE006` 등 Redirect 오류: 카카오에 등록한 Redirect URI 와 REDIRECT_URI 가 글자 하나까지 같은지
- 다시 연결하려면 스크립트 속성 `KAKAO_REFRESH` 를 지우고 `?connect=1` 로 들어온다.
- 「나와의 채팅」은 카카오톡 알림 설정에 따라 소리가 나지 않을 수 있다.
