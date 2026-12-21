import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ChatProvider } from '@/features/chat';
import { colors, fontAssets } from '@/theme';

// Keep the splash up until the fonts are ready, so text never flashes in the system font.
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  // If a font fails to load, carry on with the system font rather than blocking the app.
  const isReady = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (isReady) void SplashScreen.hideAsync();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <SafeAreaProvider>
      <KeyboardProvider>
        <ChatProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
            }}>
            <Stack.Screen name="index" />
            {/* "+" menu forms slide up over the chat. */}
            <Stack.Screen name="create/poll" options={{ presentation: 'modal' }} />
            <Stack.Screen name="create/event" options={{ presentation: 'modal' }} />
            <Stack.Screen name="create/contact" options={{ presentation: 'modal' }} />
            <Stack.Screen name="create/image" options={{ presentation: 'modal' }} />
            <Stack.Screen
              name="image/[id]"
              options={{
                presentation: 'fullScreenModal',
                animation: 'fade',
                contentStyle: { backgroundColor: '#000000' },
              }}
            />
          </Stack>
        </ChatProvider>
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}
