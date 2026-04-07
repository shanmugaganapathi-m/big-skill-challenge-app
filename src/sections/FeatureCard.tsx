import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import type { FeatureItem } from '../core/types';

interface FeatureCardProps {
  feature: FeatureItem;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{feature.icon}</Text>
      <Text style={styles.label}>{feature.label}</Text>
      <Text style={styles.desc}>{feature.desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: tokens.colors.white,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.md,
    padding: 10,
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
    marginBottom: 4,
  },
  label: {
    fontSize: tokens.fontSize.md,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.dark,
    marginBottom: 2,
    textAlign: 'center',
  },
  desc: {
    fontSize: tokens.fontSize.xs,
    color: tokens.colors.muted,
    lineHeight: 14,
    textAlign: 'center',
  },
});
