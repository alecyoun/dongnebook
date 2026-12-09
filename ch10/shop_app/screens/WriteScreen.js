import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_BASE_URL } from '../config';
import { useAuth } from '../context/AuthContext';
import { showAlert } from '../utils/alert';
import globalStyles from '../styles/global';

// 글쓰기 화면: 판매글을 서버에 등록합니다. 동네는 내 동네로 넣습니다.
export default function WriteScreen({ navigation }) {
  const { user, region } = useAuth();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async () => {
    if (!user) return showAlert('로그인이 필요합니다.', '내 정보에서 로그인한 후 글을 올려주세요.');
    if (!name.trim() || !price.trim() || !description.trim()) return showAlert('제목, 가격, 설명을 모두 입력해주세요.');

    // 판매글 등록 API는 사진과 함께 보낼 수 있는 폼 형식으로 받습니다.
    const form = new FormData();
    form.append('name', name);
    form.append('price', price);
    form.append('description', description);
    form.append('region', region);
    const res = await fetch(API_BASE_URL + '/api/products', { method: 'POST', body: form, credentials: 'include' });
    if (!res.ok) return showAlert('판매글을 올리지 못했습니다.');

    setName('');
    setPrice('');
    setDescription('');
    navigation.navigate('Home');
  };

  return (
    <View style={globalStyles.container}>
      <TextInput placeholder="제목" value={name} onChangeText={setName} style={globalStyles.input} />
      <TextInput placeholder="가격(원)" value={price} onChangeText={setPrice} keyboardType="number-pad" style={globalStyles.input} />
      <TextInput placeholder="설명" value={description} onChangeText={setDescription} multiline style={[globalStyles.input, { height: 120, textAlignVertical: 'top' }]} />
      <Text style={[globalStyles.subText, { marginBottom: 12 }]}>동네: {region}</Text>
      <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
        <Text style={globalStyles.buttonText}>등록하기</Text>
      </TouchableOpacity>
    </View>
  );
}
