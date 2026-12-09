# 9장 예제: 중고거래 기능 구현하기 (판매자에게 문의하기)

8장의 백엔드에 문의 기능을 더한 버전입니다. 문의 테이블(inquiries)과 문의 등록·조회·답변 API, 판매글 상세 화면의 문의 목록, 내 정보 화면의 답변 칸이 들어 있습니다.

실행 방법

```
cd inquiry
npm install
STAGE=10 npm start          # macOS, Linux
$env:STAGE=10; npm start    # 윈도우 PowerShell
```

브라우저에서 http://localhost:3000 에 접속해 판매자와 구매자 계정을 하나씩 만든 뒤, 구매자로 문의를 보내고 판매자의 [내 정보]에서 답변해 보세요.
