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

var price = Number(document.querySelector('.post-price').dataset.price);
var minOffer = Math.ceil(price * 0.5);
var offerOverlay = document.getElementById('offerOverlay');
var offerField = document.getElementById('offerField');
var offerInput = document.getElementById('offerInput');
var offerHelp = document.getElementById('offerHelp');

function format(n) {
  return n.toLocaleString('ko-KR');
}
function setHelp(text, isError) {
  offerHelp.textContent = text;
  offerHelp.classList.toggle('error', isError);
  offerField.classList.toggle('error', isError);
}
function resetHelp() {
  setHelp(format(minOffer) + '원 이상 ' + format(price) + '원 미만으로 입력해 주세요.', false);
}
function sendOffer() {
  var digits = offerInput.value.replace(/\D/g, '');
  if (digits === '') {
    setHelp('제안할 금액을 입력해 주세요.', true);
    return;
  }
  var offer = Number(digits);
  if (offer < minOffer) {
    setHelp('판매가의 50%(' + format(minOffer) + '원) 이상부터 제안할 수 있어요.', true);
    return;
  }
  if (offer >= price) {
    setHelp('판매가(' + format(price) + '원)보다 낮은 금액만 제안할 수 있어요.', true);
    return;
  }
  alert(format(price) + '원짜리 물건에 ' + format(offer) + '원을 제안했습니다.');
  offerOverlay.classList.remove('show');
}

document.getElementById('offerBtn').addEventListener('click', function () {
  offerInput.value = '';
  resetHelp();
  offerOverlay.classList.add('show');
  offerInput.focus();
});
offerInput.addEventListener('input', function () {
  var digits = offerInput.value.replace(/\D/g, '');
  offerInput.value = digits === '' ? '' : format(Number(digits));
  if (offerHelp.classList.contains('error')) resetHelp();
});
offerInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') sendOffer();
});
document.getElementById('offerCancelBtn').addEventListener('click', function () {
  offerOverlay.classList.remove('show');
});
document.getElementById('offerSendBtn').addEventListener('click', sendOffer);
