// 상품 상세 페이지의 버튼 동작
const PRODUCT_NAME = '기계식 키보드 Pro RGB';
const UNIT_PRICE = 149000;
const MIN_QUANTITY = 1;
const MAX_QUANTITY = 10;

const cartButton = document.getElementById('btn-cart');
const buyButton = document.getElementById('btn-buy');
const minusButton = document.getElementById('btn-qty-minus');
const plusButton = document.getElementById('btn-qty-plus');
const quantityText = document.getElementById('qty-value');
const totalPriceText = document.getElementById('total-price');

let quantity = MIN_QUANTITY;

// 숫자를 ₩149,000 형태로 바꾼다
function formatPrice(amount) {
  return '₩' + amount.toLocaleString('ko-KR');
}

// 현재 수량에 맞춰 수량, 총 결제 금액, 버튼 상태를 갱신한다
function updateOrder() {
  quantityText.textContent = quantity;
  totalPriceText.textContent = formatPrice(UNIT_PRICE * quantity);
  minusButton.disabled = quantity <= MIN_QUANTITY;
  plusButton.disabled = quantity >= MAX_QUANTITY;
}

// 수량 줄이기 버튼
minusButton.addEventListener('click', function () {
  if (quantity > MIN_QUANTITY) {
    quantity -= 1;
    updateOrder();
  }
});

// 수량 늘리기 버튼
plusButton.addEventListener('click', function () {
  if (quantity < MAX_QUANTITY) {
    quantity += 1;
    updateOrder();
  }
});

// 장바구니 담기 버튼
cartButton.addEventListener('click', function () {
  alert('장바구니에 상품을 담았습니다.');
});

// 바로구매 버튼
buyButton.addEventListener('click', function () {
  const message =
    PRODUCT_NAME + ' 상품을 구매하시겠습니까?\n\n' +
    '수량: ' + quantity + '개\n' +
    '총 결제 금액: ' + formatPrice(UNIT_PRICE * quantity);
  const ok = confirm(message);
  if (ok) {
    alert('구매가 완료되었습니다.');
  }
});

updateOrder();
