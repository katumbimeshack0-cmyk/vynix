import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export const unstable_settings = {
  initialRouteName: 'loading',
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <>
        <StatusBar style="dark" />

        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'fade',
          }}
        >
          <Stack.Screen name="loading" />
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="interests" />
          <Stack.Screen name="explore" />
          <Stack.Screen name="chat" />
        </Stack>
      </>
    </SafeAreaProvider>
  );
}