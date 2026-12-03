import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function SessionLoading() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
      <Text>Checking your session…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
});
