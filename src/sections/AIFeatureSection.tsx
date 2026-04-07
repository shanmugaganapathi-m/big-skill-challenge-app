import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FeatureCard from './FeatureCard';
import { tokens } from '../core/tokens';
import { AI_FEATURES } from '../core/constants';

export default function AIFeatureSection() {
  return (
    <View style={styles.section}>
      <Text style={styles.logo}>✨ Lucid Engine AI™</Text>
      <Text style={styles.title}>Structured · Fair · Deterministic</Text>
      <View style={styles.grid}>
        {AI_FEATURES.map((f, i) => (
          <FeatureCard key={i} feature={f} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: tokens.colors.white,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 16,
    alignItems: 'center',
  },
  logo: {
    fontSize: tokens.fontSize.h2,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.dark,
    marginBottom: 4,
  },
  title: {
    fontSize: tokens.fontSize.body,
    color: tokens.colors.muted,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    width: '100%',
  },
});
