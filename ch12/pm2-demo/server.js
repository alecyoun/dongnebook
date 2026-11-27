// PM2 화면 캡처용 간단한 서버 (3000번 포트)
const http = require("http");
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("myshop running");
}).listen(3005, () => console.log("서버 실행 중: http://localhost:3005"));
