import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ChatProvider } from '@/features/chat';
import { colors } from '@/theme';

export default function RootLayout() {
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
