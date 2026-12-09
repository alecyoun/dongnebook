import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../utils/api';

// 로그인한 사용자와 내 동네를 앱 전체에서 함께 쓰기 위한 저장소
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [region, setRegion] = useState('역삼동');

  // 로그인/로그아웃할 때 사용자와 내 동네를 함께 바꿉니다.
  const signIn = (u) => {
    setUser(u);
    if (u?.region) setRegion(u.region);
  };

  // 앱을 열 때 이미 로그인되어 있는지 서버에 확인합니다.
  useEffect(() => {
    api('/api/auth/me').then(signIn).catch(() => {});
  }, []);

  return <AuthContext.Provider value={{ user, region, setRegion, signIn }}>{children}</AuthContext.Provider>;
}
