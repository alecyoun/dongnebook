import { Platform } from 'react-native';
import * as Location from 'expo-location';

// 동네북에서 고를 수 있는 동네와 중심 좌표 (서버의 동네 목록과 같습니다)
export const REGIONS = [
  { name: '역삼동', latitude: 37.5007, longitude: 127.0365 },
  { name: '삼성동', latitude: 37.5145, longitude: 127.0565 },
  { name: '대치동', latitude: 37.4945, longitude: 127.0625 },
  { name: '논현동', latitude: 37.5115, longitude: 127.0285 },
  { name: '청담동', latitude: 37.525, longitude: 127.0495 },
];

// 좌표에서 가장 가까운 동네를 표에서 찾습니다.
function nearestDong({ latitude, longitude }) {
  const distance = (r) => (r.latitude - latitude) ** 2 + (r.longitude - longitude) ** 2;
  return [...REGIONS].sort((a, b) => distance(a) - distance(b))[0].name;
}

// 좌표(위도, 경도)를 동 이름으로 바꿉니다.
export async function findDong(coords) {
  // 휴대폰에서는 역지오코딩으로 주소를 얻어 '동'으로 끝나는 항목을 꺼냅니다.
  if (Platform.OS !== 'web') {
    try {
      const [address] = await Location.reverseGeocodeAsync(coords);
      const dong = [address?.district, address?.street, address?.name].find((v) => v && v.endsWith('동'));
      if (dong && REGIONS.some((r) => r.name === dong)) return dong;
    } catch (e) {
      // 주소를 얻지 못하면 아래의 표에서 찾습니다.
    }
  }
  // 웹에서는 역지오코딩을 쓸 수 없으므로 가장 가까운 동네를 표에서 찾습니다.
  return nearestDong(coords);
}
