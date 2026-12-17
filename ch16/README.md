# 16장까지 반영한 동네북 최종 소스

책 『AI로 진짜 서비스 만들기』 12~16장을 마친 상태의 동네북입니다. 책의 그림은 이 소스로 캡처했습니다. AI가 만드는 코드는 요청할 때마다 조금씩 달라지므로, 여러분의 결과와 똑같지 않아도 괜찮습니다.

| 폴더 | 내용 |
|---|---|
| [cursor_example](cursor_example/) | 웹과 서버. Cloudflare Workers + D1 + R2 (12장), 공개 전 페이지·SEO (13장), 끌어올리기 결제·동네 가게 광고 (15장), 도우미 챗봇·사진 초안·음성 입력 (16장) |
| [shop_app](shop_app/) | 리액트 네이티브(Expo) 앱 (10장, 13장, 16장) |

## 웹과 서버 실행 (cursor_example)

```
npm install
npx wrangler d1 execute dongnebook-db --local --file schema.sql
npx wrangler d1 execute dongnebook-db --local --file seed.sql
npx wrangler dev
```

브라우저에서 http://localhost:8787 에 접속합니다.

비밀 값은 저장소에 없습니다. 프로젝트 폴더에 `.dev.vars` 파일을 만들고 필요한 값을 넣습니다. 이 파일은 `.gitignore`에 들어 있어 GitHub에 올라가지 않습니다.

```
OPENAI_API_KEY=sk-로_시작하는_내_키
TOSS_CLIENT_KEY=토스페이먼츠_테스트_클라이언트_키
TOSS_SECRET_KEY=토스페이먼츠_테스트_시크릿_키
SESSION_SECRET=임의의_긴_문자열
```

배포할 때는 `wrangler.jsonc`의 `database_id`와 버킷 이름을 내 것으로 바꾸고, 같은 이름의 비밀 값을 `npx wrangler secret put 이름`으로 등록한 뒤 `npx wrangler deploy`를 실행합니다(12.5절).

16.4절의 `scripts/transcribe.mjs`는 프로젝트 폴더에 직접 녹음한 `example.m4a`를 넣고 `node scripts/transcribe.mjs`로 실행합니다.

## 앱 실행 (shop_app)

```
npm install
npx expo start
```

`config.js`의 `API_BASE_URL`을 내 서버 주소로 바꿉니다. 출시용 빌드(13.5절)는 `eas build:configure`로 내 Expo 계정의 프로젝트를 먼저 연결합니다.

## 공개 데모와의 차이

[cloudflare-demo](../cloudflare-demo/)는 https://dongne.technote.wiki 에 올린 체험용 데모입니다. 체험용 계정, 매일 초기화, 더 작은 AI 사용 한도가 들어 있습니다. 이 폴더는 책의 실습 흐름을 따른 버전입니다.
