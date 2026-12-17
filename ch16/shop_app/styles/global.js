// styles/global.js
// 앱 전체에서 함께 쓰는 색상, 글자 크기, 여백, 버튼 스타일
import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#2E9E5B',   // 주요 색상 (버튼 등)
  secondary: '#F5F5F5', // 보조 색상 (배경 등)
  text: '#333',         // 기본 글자 색
  subText: '#777',      // 덜 중요한 글자 색
  border: '#E3E3E3',    // 테두리 색
  error: '#D64545',     // 오류 메시지 색
};

export const fontSize = { small: 13, normal: 16, title: 20 };
export const spacing = { small: 8, normal: 16, large: 24 };

const globalStyles = StyleSheet.create({
  container: { padding: spacing.normal, backgroundColor: '#fff', flex: 1 },
  title: { fontSize: fontSize.title, fontWeight: 'bold', color: colors.text },
  text: { fontSize: fontSize.normal, color: colors.text },
  subText: { fontSize: fontSize.small, color: colors.subText },
  input: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 6,
    paddingHorizontal: 12, paddingVertical: 12, fontSize: fontSize.normal, color: colors.text,
    marginBottom: spacing.small, backgroundColor: '#fff',
  },
  button: { backgroundColor: colors.primary, padding: 12, borderRadius: 6, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: fontSize.normal, fontWeight: 'bold' },
  outlineButton: { borderWidth: 1, borderColor: colors.primary, padding: 12, borderRadius: 6, alignItems: 'center' },
  outlineButtonText: { color: colors.primary, fontSize: fontSize.normal, fontWeight: 'bold' },
  error: { fontSize: fontSize.small, color: colors.error, marginBottom: spacing.small },
});

export default globalStyles;
