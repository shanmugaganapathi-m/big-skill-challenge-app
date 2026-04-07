import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { tokens } from '../core/tokens';

type BadgeVariant = 'green' | 'primary' | 'purple' | 'amber' | 'gold' | 'success' | 'default';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

const variantStyles: Record<BadgeVariant, { bg: string; border: string; text: string }> = {
  green: {
    bg: 'rgba(74,222,128,0.15)',
    border: 'rgba(74,222,128,0.35)',
    text: tokens.colors.green,
  },
  primary: {
    bg: 'rgba(169,4,172,0.15)',
    border: 'rgba(169,4,172,0.35)',
    text: tokens.colors.primary,
  },
  purple: {
    bg: 'rgba(124,58,237,0.25)',
    border: 'rgba(124,58,237,0.35)',
    text: tokens.colors.purpleLight,
  },
  amber: {
    bg: 'rgba(245,158,11,0.15)',
    border: 'rgba(245,158,11,0.35)',
    text: tokens.colors.amber,
  },
  gold: {
    bg: 'rgba(212,175,55,0.15)',
    border: 'rgba(212,175,55,0.35)',
    text: tokens.colors.gold,
  },
  success: {
    bg: 'rgba(74,222,128,0.15)',
    border: 'rgba(74,222,128,0.35)',
    text: tokens.colors.green,
  },
  default: {
    bg: 'rgba(255,255,255,0.08)',
    border: 'rgba(255,255,255,0.15)',
    text: tokens.colors.white,
  },
};

export default function Badge({ label, variant = 'default', style }: BadgeProps) {
  const v = variantStyles[variant];
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: v.bg, borderColor: v.border },
        style,
      ]}
    >
      <Text style={[styles.text, { color: v.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 16,
    alignSelf: 'center',
    marginBottom: 14,
  },
  text: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.bold,
  },
});
