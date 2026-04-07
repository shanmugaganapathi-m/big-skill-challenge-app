import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import BrandCard from './BrandCard';
import { tokens } from '../core/tokens';
import { BRANDS } from '../core/constants';

export default function BrandsSection() {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>🏢 Past Winners From</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {BRANDS.map((brand) => (
          <BrandCard key={brand} name={brand} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  heading: {
    fontSize: tokens.fontSize.body,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.dark,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
});
