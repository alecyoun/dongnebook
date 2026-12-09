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

var PRICE = 35000;
var offerOverlay = document.getElementById('offerOverlay');
var offerInput = document.getElementById('offerInput');
var offerMsg = document.getElementById('offerMsg');
document.getElementById('offerBtn').addEventListener('click', function () {
  offerInput.value = ''; offerMsg.textContent = '';
  offerOverlay.classList.add('show');
});
document.getElementById('offerCancel').addEventListener('click', function () {
  offerOverlay.classList.remove('show');
});
document.getElementById('offerSend').addEventListener('click', function () {
  var v = Number(offerInput.value);
  if (!v || v < PRICE * 0.5 || v >= PRICE) {
    offerMsg.textContent = '판매 가격의 50% 이상, 판매 가격 미만으로 입력해 주세요.';
    return;
  }
  alert(PRICE.toLocaleString() + '원짜리 물건에 ' + v.toLocaleString() + '원을 제안했습니다.');
  offerOverlay.classList.remove('show');
});
