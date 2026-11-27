import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL } from '../config';
import { colors, fontSize, spacing } from '../styles/global';

// 거래 상태마다 다른 색
const statusColors = { 판매중: colors.primary, 예약중: '#C77700', 거래완료: '#888' };

// 판매글 카드: 사진, 제목, 가격, 동네, 거래 상태를 보여 줍니다.
export default function ProductCard({ product }) {
  const statusColor = statusColors[product.status] || colors.subText;
  return (
    <View style={styles.card}>
      {product.imageUrl ? (
        <Image source={{ uri: API_BASE_URL + product.imageUrl }} style={styles.photo} accessibilityLabel={product.name + ' 사진'} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Ionicons name="image-outline" size={28} color="#aaa" />
        </View>
      )}
      <View style={styles.info}>
        <View>
          <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
          <Text style={styles.region}>{product.region}{product.sellerNickname ? ' · ' + product.sellerNickname : ''}</Text>
        </View>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>{product.price.toLocaleString('ko-KR')}원</Text>
          <Text style={[styles.status, { color: statusColor, borderColor: statusColor }]}>{product.status}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: spacing.normal, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: '#fff' },
  photo: { width: 92, height: 92, borderRadius: 10, backgroundColor: colors.secondary },
  noPhoto: { alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: spacing.normal, justifyContent: 'space-between' },
  name: { fontSize: fontSize.normal, color: colors.text },
  region: { fontSize: fontSize.small, color: colors.subText, marginTop: 4 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price: { fontSize: 17, fontWeight: 'bold', color: colors.text },
  status: { fontSize: 12, fontWeight: 'bold', borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 3 },
});
