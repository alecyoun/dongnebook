import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import WriteScreen from '../screens/WriteScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../styles/global';

const Tab = createBottomTabNavigator();

// 탭마다 보여 줄 아이콘 이름
const icons = { Home: 'home', Write: 'create', Profile: 'person' };

// 하단 탭 메뉴 설정
export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={focused ? icons[route.name] : icons[route.name] + '-outline'} size={size} color={color} />
        ),
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#888',
        tabBarLabelStyle: { fontSize: 12 },
        tabBarStyle: { height: 64 },
        headerTintColor: colors.text,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: '홈', headerShown: false }} />
      <Tab.Screen name="Write" component={WriteScreen} options={{ title: '글쓰기' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: '내 정보' }} />
    </Tab.Navigator>
  );
}
