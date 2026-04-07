import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';

interface SignInButtonProps {
  label?: string;
  onPress: () => void;
}

export default function SignInButton({ label = 'Sign In', onPress }: SignInButtonProps) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: tokens.colors.primary,
    borderWidth: 1,
    borderColor: tokens.colors.primary,
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 14,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: tokens.colors.white,
    fontWeight: tokens.fontWeight.bold,
    fontSize: tokens.fontSize.base,
  },
});
