import { API_BASE_URL } from '../config';

// 서버 API를 호출하는 공통 함수. 로그인 상태(세션 쿠키)를 함께 보냅니다.
export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(API_BASE_URL + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || '요청을 처리하지 못했습니다.');
  return data;
}
