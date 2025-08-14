import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Haha() {
  return (
    <View style={styles.container}>
      <Text>Aguyyy!</Text>
      <Text>Haha</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});