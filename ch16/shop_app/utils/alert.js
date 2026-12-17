import { Alert, Platform } from 'react-native';

// 알림 창을 띄웁니다. 휴대폰에서는 기본 알림 창(Alert)을 쓰고,
// 웹에서는 Alert가 동작하지 않으므로 앱 안의 알림 상자(components/AlertBox.js)를 씁니다.
let showOnWeb = null;
export const setWebAlert = (fn) => {
  showOnWeb = fn;
};

export function showAlert(title, message) {
  if (Platform.OS === 'web' && showOnWeb) showOnWeb({ title, message });
  else Alert.alert(title, message);
}
