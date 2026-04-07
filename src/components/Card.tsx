import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { tokens } from '../core/tokens';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  dark?: boolean;
}

export default function Card({ children, style, dark = false }: CardProps) {
  return (
    <View style={[styles.card, dark ? styles.dark : styles.light, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: tokens.radius.xl,
    padding: 14,
    marginBottom: 14,
  },
  light: {
    backgroundColor: tokens.colors.white,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  dark: {
    backgroundColor: '#4e4e4e',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
});
