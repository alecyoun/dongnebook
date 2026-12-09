document.getElementById('likeBtn').addEventListener('click', function () {
  alert('관심 목록에 담았습니다.');
});
var overlay = document.getElementById('askOverlay');
document.getElementById('askBtn').addEventListener('click', function () {
  overlay.classList.add('show');
});
document.getElementById('cancelBtn').addEventListener('click', function () {
  overlay.classList.remove('show');
});
document.getElementById('sendBtn').addEventListener('click', function () {
  alert('판매자에게 문의를 보냈습니다.');
  overlay.classList.remove('show');
});
