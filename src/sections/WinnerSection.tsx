import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';

export default function WinnerSection() {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>🏅 Previous Winner</Text>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>Jordan D.</Text>
          <Text style={styles.location}>Melbourne, VIC</Text>
          <Text style={styles.prize}>Won: Luxury Caravan • A$120,000</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Winner</Text>
        </View>
      </View>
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
  card: {
    backgroundColor: tokens.colors.white,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: tokens.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarText: {
    color: tokens.colors.white,
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.black,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: tokens.fontSize.body,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.dark,
  },
  location: {
    fontSize: tokens.fontSize.md,
    color: tokens.colors.muted,
    marginTop: 1,
  },
  prize: {
    fontSize: tokens.fontSize.md,
    color: tokens.colors.secondary,
    fontWeight: tokens.fontWeight.semibold,
    marginTop: 3,
  },
  badge: {
    backgroundColor: 'rgba(74,222,128,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(74,222,128,0.35)',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  badgeText: {
    color: tokens.colors.green,
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.bold,
  },
});
