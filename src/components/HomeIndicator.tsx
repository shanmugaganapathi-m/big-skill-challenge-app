import React from 'react';
import { View, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';

export default function HomeIndicator() {
  return (
    <View style={styles.bar}>
      <View style={styles.pill} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: tokens.device.homeBarHeight,
    backgroundColor: tokens.colors.statusBar,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  pill: {
    width: 134,
    height: 5,
    backgroundColor: 'rgba(255,255,255,0.28)',
    borderRadius: 3,
  },
});
