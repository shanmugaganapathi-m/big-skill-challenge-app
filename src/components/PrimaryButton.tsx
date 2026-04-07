import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { tokens } from '../core/tokens';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  pill?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  suffix?: string;
}

export default function PrimaryButton({
  label,
  onPress,
  disabled = false,
  pill = false,
  style,
  textStyle,
  suffix = '',
}: PrimaryButtonProps) {
  if (disabled) {
    return (
      <TouchableOpacity
        style={[styles.base, pill ? styles.pill : styles.rounded, styles.disabled, style]}
        onPress={onPress}
        disabled
        activeOpacity={0.7}
      >
        <Text style={[styles.text, styles.disabledText, textStyle]}>
          {label}
          {suffix}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={style}>
      <LinearGradient
        colors={tokens.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.base, pill ? styles.pill : styles.rounded]}
      >
        <Text style={[styles.text, textStyle]}>
          {label}
          {suffix}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 15,
    width: '100%',
  },
  rounded: {
    borderRadius: tokens.radius.sm,
  },
  pill: {
    borderRadius: tokens.radius.pill,
  },
  disabled: {
    backgroundColor: tokens.colors.background,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  text: {
    color: tokens.colors.white,
    fontSize: tokens.fontSize.xl,
    fontWeight: tokens.fontWeight.black,
  },
  disabledText: {
    color: tokens.colors.mutedLight,
  },
});
