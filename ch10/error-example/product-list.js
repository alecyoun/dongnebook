// 동네북 판매글 목록 화면: 서버에서 판매글 목록을 받아 화면에 그립니다.
// 8장에서 API 응답이 { data, meta } 형태로 바뀐 뒤 생기는 오류를 재현합니다.
const response = {
  data: [
    { id: 1, name: '무선 키보드', price: 35000 },
    { id: 2, name: '원목 의자', price: 35000 },
  ],
  meta: { total: 2 },
};

function renderProducts(products) {
  const html = products.map((p) => '<li>' + p.name + ' - ' + p.price.toLocaleString() + '원</li>');
  document.getElementById('product-list').innerHTML = html.join('');
}

renderProducts(response.products);
