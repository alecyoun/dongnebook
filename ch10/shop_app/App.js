import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import TabNavigator from './navigation/TabNavigator';
import SignupScreen from './screens/SignupScreen';
import LoginScreen from './screens/LoginScreen';
import RegionScreen from './screens/RegionScreen';
import AlertBox from './components/AlertBox';
import { AuthProvider } from './context/AuthContext';
import { colors } from './styles/global';

const Stack = createNativeStackNavigator();

// 앱의 시작점. 전체 화면 구조를 정의합니다.
export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerTintColor: colors.text, headerBackTitle: '뒤로' }}>
          <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="Signup" component={SignupScreen} options={{ title: '회원 가입' }} />
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: '로그인' }} />
          <Stack.Screen name="Region" component={RegionScreen} options={{ title: '동네 설정' }} />
        </Stack.Navigator>
        <StatusBar style="dark" />
      </NavigationContainer>
      <AlertBox />
    </AuthProvider>
  );
}
