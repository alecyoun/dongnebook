import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, spacing } from '../styles/global';

// 프로필 카드: 프로필 사진, 닉네임, 내 동네를 보여 줍니다.
export default function ProfileCard({ nickname, region }) {
  return (
    <View style={styles.card}>
      <View style={styles.photo}>
        <Ionicons name="person" size={36} color="#fff" />
      </View>
      <View>
        <Text style={styles.nickname}>{nickname}</Text>
        <View style={styles.regionRow}>
          <Ionicons name="location-outline" size={16} color={colors.primary} />
          <Text style={styles.region}>내 동네: {region}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    padding: spacing.normal, borderRadius: 16, borderWidth: 1, borderColor: colors.border,
    // 그림자 효과
    shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 4,
  },
  photo: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center', marginRight: spacing.normal,
  },
  nickname: { fontSize: fontSize.title, fontWeight: 'bold', color: colors.text },
  regionRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  region: { fontSize: 15, color: colors.subText, marginLeft: 4 },
});
