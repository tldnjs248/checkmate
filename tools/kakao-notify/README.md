# 포트폴리오 문의 → 카카오톡 알림 연결 (2026-12-03)

사이트 문의 폼(contact.js)이 보낸 내용을 Google Apps Script(Code.gs)가 받아
**내 카카오톡 「나와의 채팅」**과 **내 메일**로 넘긴다. 비밀 값(카카오 키 · 토큰)은 코드에 없고
Apps Script 의 스크립트 속성에만 있다.

## 1. 카카오 디벨로퍼스 (developers.kakao.com)
1. 내 애플리케이션 → 애플리케이션 추가 (이름 예: 포트폴리오 알림)
2. 앱 키 → **REST API 키** 복사
3. 플랫폼 → Web → 사이트 도메인에 `https://tldnjs248.github.io` 추가 (톡 안 「사이트 열기」 링크용)
4. 카카오 로그인 → **활성화 ON**
5. 동의항목 → **카카오톡 메시지 전송(talk_message)** → 선택 동의로 설정
6. Redirect URI 는 3번 단계(Apps Script 배포) 뒤에 넣는다

## 2. Apps Script (script.google.com)
1. 새 프로젝트 → `Code.gs` 내용 전체 붙여넣기 → 저장
2. 배포 → 새 배포 → 유형 **웹 앱** / 실행: **나** / 액세스: **모든 사용자** → 배포 → 권한 허용
   (「확인되지 않은 앱」 경고가 나오면 고급 → 이동. 내 스크립트라 괜찮다)
3. 나온 웹 앱 주소(`https://script.google.com/macros/s/…/exec`) 복사
4. 프로젝트 설정(톱니) → 스크립트 속성 추가
   | 속성 | 값 |
   |---|---|
   | KAKAO_REST_KEY | 1-2 의 REST API 키 |
   | REDIRECT_URI | 2-3 의 웹 앱 주소 |
   | NOTIFY_EMAIL | 사본 받을 메일 |
5. 카카오 디벨로퍼스 → 카카오 로그인 → **Redirect URI 에 같은 웹 앱 주소 등록**

## 3. 연결
1. 편집기 위 함수 목록에서 `connectUrl` 실행 → 실행 로그의 주소를 브라우저에서 연다
2. 카카오 로그인 · 메시지 전송 동의 → 「연결 완료」 화면 + 카톡 「나와의 채팅」에 시험 톡
3. `installTrigger` 한 번 실행 (매일 토큰 갱신 — 안 하면 두 달 뒤 끊긴다)

## 4. 사이트에 주소 넣기
`contact.js` 맨 위 `ENDPOINT` 에 웹 앱 주소를 넣고 판 번호를 올려 배포한다.
비어 있으면 폼은 꺼지고 메일 링크가 예전처럼 메일 앱을 연다.

## 막힐 때
- 시험 톡이 안 온다 → Apps Script 왼쪽 「실행」 기록에서 `카카오 전송 실패` 로그 확인
  - `-402` / insufficient scopes: 동의항목 talk_message 를 켜고 3번을 다시
  - `KOE006` 등 Redirect 오류: 카카오에 등록한 Redirect URI 와 REDIRECT_URI 속성이 글자 하나까지 같은지
- `Code.gs` 를 고치면 **배포 → 배포 관리 → 수정 → 새 버전** 으로 다시 배포해야 반영된다(주소는 그대로).
