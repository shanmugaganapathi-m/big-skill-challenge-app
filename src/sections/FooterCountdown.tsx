import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CountdownTile from './CountdownTile';
import { tokens } from '../core/tokens';

interface FooterCountdownProps {
  dark?: boolean;
  label?: string;
}

export default function FooterCountdown({
  dark = false,
  label = 'Competition Closes In',
}: FooterCountdownProps) {
  const [days, setDays] = useState(89);
  const [hours, setHours] = useState(14);
  const [mins, setMins] = useState(22);
  const [secs, setSecs] = useState(41);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecs((s) => {
        if (s > 0) return s - 1;
        setMins((m) => {
          if (m > 0) return m - 1;
          setHours((h) => {
            if (h > 0) return h - 1;
            setDays((d) => Math.max(0, d - 1));
            return 23;
          });
          return 59;
        });
        return 59;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={[styles.card, dark && styles.cardDark]}>
      <Text style={[styles.label, dark && styles.labelDark]}>{label}</Text>
      <View style={styles.row}>
        <CountdownTile value={String(days).padStart(2, '0')} label="Days" dark={dark} />
        <CountdownTile value={String(hours).padStart(2, '0')} label="Hours" dark={dark} />
        <CountdownTile value={String(mins).padStart(2, '0')} label="Mins" dark={dark} />
        <CountdownTile value={String(secs).padStart(2, '0')} label="Secs" dark={dark} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.colors.white,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: 14,
    padding: 12,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginBottom: 14,
  },
  cardDark: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderColor: 'rgba(255,255,255,0.1)',
  },
  label: {
    fontSize: tokens.fontSize.md,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.muted,
    marginBottom: 8,
  },
  labelDark: {
    color: 'rgba(255,255,255,0.45)',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
  },
});
