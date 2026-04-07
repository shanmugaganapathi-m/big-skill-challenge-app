import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SignInButton from '../components/SignInButton';
import { tokens } from '../core/tokens';
import type { NavProps } from '../core/types';

export default function LandingHeader({ onNavigate }: NavProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>🏆 BigSkill</Text>
      <SignInButton onPress={() => onNavigate('Register')} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'rgba(35,47,62,0.92)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  logo: {
    color: tokens.colors.white,
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.black,
  },
});
