
import * as Device from 'expo-device';
import { useState } from 'react';
import { Alert, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { supabase } from '@/lib/supabase';
import FormButton from '@/components/ui/FormButton';

import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }

  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }

  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';

  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText> in terminal
    </ThemedText>
  );
}

export default function HomeScreen() {
  const [isSigningOut, setIsSigningOut] = useState(false);

  // Sign out using Supabase
  const handleSignOut = async () => {
    setIsSigningOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        Alert.alert('Sign Out Failed', error.message);
      }

      // Protected navigation handles the redirect.
    } catch (error) {
      Alert.alert(
        'Sign Out Failed',
        error instanceof Error
          ? error.message
          : 'Unable to sign out. Please try again.'
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>

        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />

          <ThemedText type="title" style={styles.title}>
            Welcome to&nbsp;Expo
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.code}>
          get started
        </ThemedText>

        <ThemedView
          type="backgroundElement"
          style={styles.stepContainer}
        >
          <HintRow
            title="Try editing"
            hint={
              <ThemedText type="code">
                src/app/index.tsx
              </ThemedText>
            }
          />

          <HintRow
            title="Dev tools"
            hint={getDevMenuHint()}
          />

          <HintRow
            title="Fresh start"
            hint={
              <ThemedText type="code">
                npm run reset-project
              </ThemedText>
            }
          />
        </ThemedView>

        {/* Sign-Out Button */}
        <ThemedView style={styles.signOutContainer}>
          <FormButton
            title={isSigningOut ? 'Signing Out...' : 'Sign Out'}
            onPress={handleSignOut}
            disabled={isSigningOut}
          />
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}

      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },

  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },

  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },

  title: {
    textAlign: 'center',
  },

  code: {
    textTransform: 'uppercase',
  },

  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },

  signOutContainer: {
    width: '100%',
    marginTop: 16,
    marginBottom: 16,
  },
});
