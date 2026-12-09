import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import { showAlert } from '../utils/alert';
import { findDong, REGIONS } from '../utils/dong';
import globalStyles, { colors, fontSize, spacing } from '../styles/global';

// 동네 설정 화면: 내 위치로 동네를 찾고, 내 동네로 저장합니다.
export default function RegionScreen({ navigation }) {
  const { user, signIn, setRegion } = useAuth();
  const [status, setStatus] = useState('loading'); // loading(확인 중), found(찾음), denied(권한 없음)
  const [dong, setDong] = useState('');

  useEffect(() => {
    (async () => {
      try {
        // 1. 위치 권한 요청
        const permission = await Location.requestForegroundPermissionsAsync();
        if (permission.status !== 'granted') return setStatus('denied');
        // 2. 현재 좌표 읽기 → 3. 동 이름으로 바꾸기
        const position = await Location.getCurrentPositionAsync({});
        setDong(await findDong(position.coords));
        setStatus('found');
      } catch (e) {
        setStatus('denied');
      }
    })();
  }, []);

  // 고른 동네를 내 동네로 저장합니다. 서버에는 좌표가 아니라 동 이름만 보냅니다.
  const saveRegion = async (name) => {
    try {
      if (user) {
        const result = await api('/api/auth/region', { method: 'PUT', body: { region: name } });
        signIn(result.user);
      } else {
        setRegion(name);
      }
      navigation.goBack();
    } catch (e) {
      showAlert('동네를 저장하지 못했습니다.', e.message);
    }
  };

  if (status === 'loading') {
    return (
      <View style={globalStyles.container}>
        <Text style={styles.guide}>현재 위치를 확인하고 있습니다.</Text>
      </View>
    );
  }

  if (status === 'denied') {
    return (
      <View style={globalStyles.container}>
        <Text style={styles.guide}>위치 권한이 없어 동네를 자동으로 설정할 수 없습니다. 목록에서 직접 선택해주세요.</Text>
        {REGIONS.map((r) => (
          <TouchableOpacity key={r.name} style={styles.regionItem} onPress={() => saveRegion(r.name)}>
            <Text style={globalStyles.text}>{r.name}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.subText} />
          </TouchableOpacity>
        ))}
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <View style={styles.box}>
        <Ionicons name="location" size={44} color={colors.primary} />
        <Text style={styles.dong}>현재 동네: {dong}</Text>
        <Text style={styles.note}>내 위치에서 찾은 동네입니다.</Text>
      </View>
      <TouchableOpacity style={globalStyles.button} onPress={() => saveRegion(dong)}>
        <Text style={globalStyles.buttonText}>이 동네로 설정</Text>
      </TouchableOpacity>
      <Text style={styles.small}>좌표는 동 이름을 찾는 데만 쓰고, 서버에는 동 이름만 저장합니다.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  guide: { fontSize: 15, color: colors.subText, lineHeight: 22, marginBottom: spacing.normal },
  box: {
    alignItems: 'center', backgroundColor: colors.secondary, borderRadius: 12,
    paddingVertical: spacing.large, marginBottom: spacing.normal,
  },
  dong: { fontSize: 22, fontWeight: 'bold', color: colors.text, marginTop: spacing.small },
  note: { fontSize: fontSize.small, color: colors.subText, marginTop: 6 },
  small: { fontSize: fontSize.small, color: colors.subText, marginTop: spacing.normal, textAlign: 'center' },
  regionItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
});
