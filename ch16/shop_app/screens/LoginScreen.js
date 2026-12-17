import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import globalStyles from '../styles/global';

// 로그인 화면
export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const result = await api('/api/auth/login', { method: 'POST', body: { username, password } });
      signIn(result.user);
      navigation.goBack();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={globalStyles.container}>
      <TextInput placeholder="아이디" value={username} onChangeText={setUsername} style={globalStyles.input} autoCapitalize="none" />
      <TextInput placeholder="비밀번호" value={password} onChangeText={setPassword} secureTextEntry style={globalStyles.input} />
      {error ? <Text style={globalStyles.error}>{error}</Text> : null}
      <TouchableOpacity style={globalStyles.button} onPress={handleLogin}>
        <Text style={globalStyles.buttonText}>로그인</Text>
      </TouchableOpacity>
    </View>
  );
}
