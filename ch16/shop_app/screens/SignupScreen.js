import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { api } from '../utils/api';
import { showAlert } from '../utils/alert';
import globalStyles from '../styles/global';

// 회원 가입 화면
export default function SignupScreen() {
  // 각 입력값을 상태(State)로 관리
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');

  // 입력값 검증. 문제가 있으면 메시지를, 없으면 빈 글자를 돌려줍니다.
  const validate = () => {
    if (!email.trim()) return '이메일을 입력해주세요';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return '올바른 이메일 형식이 아닙니다';
    if (!username.trim()) return '아이디를 입력해주세요';
    if (password.length < 8) return '비밀번호는 8자 이상이어야 합니다';
    if (!nickname.trim()) return '닉네임을 입력해주세요';
    return '';
  };

  // 가입 버튼을 눌렀을 때 실행되는 함수. 입력값을 서버의 회원 가입 API로 보냅니다.
  const handleSubmit = async () => {
    const message = validate();
    setError(message);
    if (message) return;
    try {
      await api('/api/auth/signup', { method: 'POST', body: { email, username, password, nickname } });
      showAlert('가입 완료', '회원 가입이 완료되었습니다.');
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={globalStyles.container}>
      <TextInput placeholder="이메일" value={email} onChangeText={setEmail} style={globalStyles.input} keyboardType="email-address" autoCapitalize="none" />
      <TextInput placeholder="아이디" value={username} onChangeText={setUsername} style={globalStyles.input} autoCapitalize="none" />
      <TextInput placeholder="비밀번호" value={password} onChangeText={setPassword} secureTextEntry style={globalStyles.input} />
      <TextInput placeholder="닉네임" value={nickname} onChangeText={setNickname} maxLength={20} style={globalStyles.input} />
      {error ? <Text style={globalStyles.error}>{error}</Text> : null}
      <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
        <Text style={globalStyles.buttonText}>가입하기</Text>
      </TouchableOpacity>
    </View>
  );
}
