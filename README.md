# 동네북

동네 이웃끼리 쓰던 물건을 사고파는 동네 중고거래 서비스입니다.

## 실행

```
npm install
npm start
```

브라우저에서 http://localhost:3000 에 접속합니다.

## Cloudflare 데모

[`cloudflare-demo/`](cloudflare-demo/) 폴더는 동네북을 Cloudflare Workers로 옮겨 https://dongne.technote.wiki 에 올린 데모 소스입니다.

## 책 예제 (AI로 진짜 서비스 만들기)

장별 예제 코드입니다. 각 폴더의 README에 실행 방법이 있습니다.

| 폴더 | 장 | 내용 |
|---|---|---|
| [ch03](ch03/) | 3장 | 챗GPT로 만든 판매글 상세 화면 |
| [ch04](ch04/) | 4장 | 그록 빌드로 다듬은 판매글 상세 페이지 |
| [ch06](ch06/) | 5~6장 | 클로드 코드로 문의 목록과 가격 제안을 더한 페이지 |
| [ch08](ch08/) | 8장 | Express 서버와 백엔드 전체 |
| [ch09](ch09/) | 9장 | 판매자에게 문의하기 (문의 등록·답변) |
| [ch10](ch10/) | 10장 | 리액트 네이티브(Expo) 앱 |
| [ch11](ch11/) | 11장 | 오류 해결 연습용 코드 |
| [ch12](ch12/) | 12장 | 서버를 직접 운영할 때의 참고 설정(Nginx, PM2) |
| [ch16](ch16/) | 12~16장 | 16장까지 반영한 최종 소스 (웹·서버, 앱) |
| [cloudflare-demo](cloudflare-demo/) | 공개 데모 | https://dongne.technote.wiki 에 올린 체험용 데모 |

저장소 루트의 server.js와 public 폴더는 책 8~9장을 캡처할 때 쓴 단계별 서버입니다. 환경 변수 STAGE(1~10)로 단계를 고릅니다.
