import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { tokens } from '../core/tokens';
import type { StepItem } from '../core/types';

interface StepCardProps {
  step: StepItem;
  isLast?: boolean;
}

export default function StepCard({ step, isLast = false }: StepCardProps) {
  return (
    <View style={[styles.item, !isLast && styles.itemBorder]}>
      <LinearGradient
        colors={tokens.gradients.purpleDeep}
        style={styles.num}
      >
        <Text style={styles.numText}>{step.num}</Text>
      </LinearGradient>
      <View style={styles.content}>
        <Text style={styles.title}>{step.title}</Text>
        <Text style={styles.desc}>{step.desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  num: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  numText: {
    color: tokens.colors.white,
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.black,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: tokens.fontSize.body,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.dark,
    marginBottom: 3,
  },
  desc: {
    fontSize: tokens.fontSize.md,
    color: tokens.colors.muted,
    lineHeight: 18,
  },
});
