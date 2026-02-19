import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import 'react-native-reanimated';
import '../src/locales/i18n';

export default function RootLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* This "index" refers to app/index.tsx */}
        <Stack.Screen name="index" />
      </Stack>
      <StatusBar style="dark" />
    </View>
  );
}