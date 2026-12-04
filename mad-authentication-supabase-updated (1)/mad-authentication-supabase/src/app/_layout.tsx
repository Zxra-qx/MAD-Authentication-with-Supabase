import { Stack } from 'expo-router';

import SessionLoading from '@/components/SessionLoading';
import { supabase } from '@/lib/supabase';
import { AuthProvider, useAuth } from '@/providers/AuthProvider';

function RootNavigator() {
  const { session, isRestoring } = useAuth();

  if (isRestoring) {
    return <SessionLoading />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
      </Stack.Protected>

      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(game)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider client={supabase}>
      <RootNavigator />
    </AuthProvider>
  );
}
