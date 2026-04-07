import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import StepCard from './StepCard';
import Card from '../components/Card';
import { tokens } from '../core/tokens';
import { HOW_IT_WORKS } from '../core/constants';

export default function JourneySection() {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>⚡ How It Works</Text>
      <Card style={styles.card}>
        {HOW_IT_WORKS.map((step, i) => (
          <StepCard key={step.num} step={step} isLast={i === HOW_IT_WORKS.length - 1} />
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  heading: {
    fontSize: tokens.fontSize.xl,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.dark,
    marginBottom: 12,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
});
