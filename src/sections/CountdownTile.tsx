import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';

interface CountdownTileProps {
  value: string | number;
  label: string;
  dark?: boolean;
}

export default function CountdownTile({ value, label, dark = false }: CountdownTileProps) {
  return (
    <View style={[styles.tile, dark ? styles.dark : styles.light]}>
      <Text style={[styles.num, dark && styles.numDark]}>{value}</Text>
      <Text style={[styles.label, dark && styles.labelDark]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  light: {
    backgroundColor: tokens.colors.background,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  dark: {
    backgroundColor: 'rgba(124,58,237,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(124,58,237,0.3)',
  },
  num: {
    fontSize: 20,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.primary,
  },
  numDark: {
    color: tokens.colors.purpleLight,
  },
  label: {
    fontSize: tokens.fontSize.xs,
    color: tokens.colors.muted,
    fontWeight: tokens.fontWeight.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  labelDark: {
    color: 'rgba(196,181,253,0.6)',
  },
});
