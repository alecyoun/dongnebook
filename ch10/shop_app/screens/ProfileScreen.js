import { Text, TouchableOpacity, View } from 'react-native';
import ProfileCard from '../components/ProfileCard';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import globalStyles, { spacing } from '../styles/global';

// 내 정보 화면
export default function ProfileScreen({ navigation }) {
  const { user, region, signIn } = useAuth();

  const logout = async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    signIn(null);
  };

  return (
    <View style={globalStyles.container}>
      <ProfileCard nickname={user ? user.nickname : '동네북 이웃'} region={region} />

      <View style={{ marginTop: spacing.large, gap: spacing.small }}>
        {user ? (
          <>
            <Text style={globalStyles.subText}>아이디 {user.username}(으)로 로그인했습니다.</Text>
            <TouchableOpacity style={globalStyles.outlineButton} onPress={logout}>
              <Text style={globalStyles.outlineButtonText}>로그아웃</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={globalStyles.subText}>로그인하면 판매글을 올리고 내 동네를 저장할 수 있습니다.</Text>
            <TouchableOpacity style={globalStyles.button} onPress={() => navigation.navigate('Login')}>
              <Text style={globalStyles.buttonText}>로그인</Text>
            </TouchableOpacity>
            <TouchableOpacity style={globalStyles.outlineButton} onPress={() => navigation.navigate('Signup')}>
              <Text style={globalStyles.outlineButtonText}>회원 가입</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}
