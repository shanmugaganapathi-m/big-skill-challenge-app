import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';

interface PhaseTitleProps {
  phase: string;
  title: string;
  subtitle?: string;
}

export default function PhaseTitle({ phase, title, subtitle }: PhaseTitleProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.phase}>{phase}</Text>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.sub}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  phase: {
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: tokens.fontSize.h1,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.dark,
    marginBottom: 4,
  },
  sub: {
    fontSize: tokens.fontSize.body,
    color: tokens.colors.muted,
    lineHeight: 22,
  },
});
