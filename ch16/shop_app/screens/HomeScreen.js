import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import { colors, fontSize, spacing } from '../styles/global';

// 홈 화면: 내 동네의 판매글 목록
export default function HomeScreen({ navigation }) {
  const { region } = useAuth();
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('판매글을 불러오고 있습니다.');

  // 화면이 열릴 때마다 서버에서 내 동네 판매글만 불러옵니다.
  useFocusEffect(
    useCallback(() => {
      api('/api/products?region=' + encodeURIComponent(region))
        .then((result) => {
          setProducts(result.data);
          setMessage('아직 이 동네에 올라온 판매글이 없습니다.');
        })
        .catch(() => setMessage('판매글을 불러오지 못했습니다. 서버가 실행 중인지 확인해주세요.'));
    }, [region])
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* 동네 이름을 누르면 동네 설정 화면으로 이동 */}
        <TouchableOpacity style={styles.regionButton} onPress={() => navigation.navigate('Region')}>
          <Ionicons name="location" size={20} color={colors.primary} />
          <Text style={styles.regionText}>{region}</Text>
          <Ionicons name="chevron-down" size={18} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity accessibilityLabel="검색">
          <Ionicons name="search" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProductCard product={item} />}
        ListEmptyComponent={<Text style={styles.message}>{message}</Text>}
        contentContainerStyle={styles.list}
      />

      {/* 떠 있는 글쓰기 버튼 */}
      <TouchableOpacity style={styles.writeButton} onPress={() => navigation.navigate('Write')}>
        <Ionicons name="add" size={22} color="#fff" />
        <Text style={styles.writeButtonText}>글쓰기</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.normal, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  regionButton: { flexDirection: 'row', alignItems: 'center' },
  regionText: { fontSize: fontSize.title, fontWeight: 'bold', color: colors.text, marginHorizontal: 4 },
  list: { paddingBottom: 80 },
  message: { textAlign: 'center', color: colors.subText, fontSize: 15, marginTop: 60 },
  writeButton: {
    position: 'absolute', right: spacing.normal, bottom: spacing.normal,
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary,
    paddingVertical: 12, paddingHorizontal: 18, borderRadius: 28,
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 5,
  },
  writeButtonText: { color: '#fff', fontSize: fontSize.normal, fontWeight: 'bold', marginLeft: 4 },
});
