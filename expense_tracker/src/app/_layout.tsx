import '../global.css'
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { useFonts } from 'expo-font'
import { useAuthStore } from '@/stores/authStore';
import { LogBox } from 'react-native';

LogBox.ignoreLogs([/.*/])

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const { isAuthenticated } = useAuthStore()

  const [fontsLoaded, error] = useFonts({
    'Poppins-ExtraLight': require('../../assets/fonts/Poppins/Poppins-ExtraLight.ttf'),
    'Poppins-Light': require('../../assets/fonts/Poppins/Poppins-Light.ttf'),
    'Poppins-Thin': require('../../assets/fonts/Poppins/Poppins-Thin.ttf'),
    'Poppins-light': require('../../assets/fonts/Poppins/Poppins-Light.ttf'),
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Poppins-SemiBold': require('../../assets/fonts/Poppins/Poppins-SemiBold.ttf'),
    'Poppins-Bold': require('../../assets/fonts/Poppins/Poppins-Bold.ttf'),
    'Poppins-Black': require('../../assets/fonts/Poppins/Poppins-Black.ttf'),
  })

  return (
    <Stack
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name='(tabs)'/>
      </Stack.Protected>
      <Stack.Screen name='loginScreen'/>
      <Stack.Screen name='registerScreen'/>
    </Stack>
  );
}
