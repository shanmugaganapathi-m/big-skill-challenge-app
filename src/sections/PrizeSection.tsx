import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { tokens } from '../core/tokens';
import { PRIZES } from '../core/constants';

export default function PrizeSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View style={styles.section}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / tokens.device.width);
          setActiveIndex(idx);
        }}
      >
        {PRIZES.map((prize) => (
          <View key={prize.id} style={styles.slide}>
            <View style={styles.card}>
              <View style={styles.imgPlaceholder}>
                <Text style={styles.imgEmoji}>🏆</Text>
              </View>
              <View style={styles.overlay}>
                <Text style={styles.tag}>{prize.tag}</Text>
                <Text style={styles.name}>{prize.name}</Text>
                <Text style={styles.value}>{prize.value}</Text>
              </View>
              <View
                style={[
                  styles.activeBadge,
                  prize.status === 'coming-soon' && { backgroundColor: 'rgba(124,58,237,0.85)' },
                ]}
              >
                <Text style={styles.activeBadgeText}>
                  {prize.status === 'current' ? 'Current Prize' : 'Coming Soon'}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.dots}>
        {PRIZES.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeIndex && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 12,
  },
  slide: {
    width: tokens.device.width,
    paddingHorizontal: 16,
  },
  card: {
    borderRadius: 18,
    overflow: 'hidden',
    height: 190,
    position: 'relative',
    backgroundColor: tokens.colors.dark,
  },
  imgPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(35,47,62,0.8)',
  },
  imgEmoji: {
    fontSize: 64,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 14,
    paddingBottom: 12,
    paddingTop: 40,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  tag: {
    fontSize: tokens.fontSize.xs,
    color: 'rgba(255,255,255,0.65)',
    fontWeight: tokens.fontWeight.bold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  name: {
    fontSize: tokens.fontSize.h3,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.white,
    marginBottom: 1,
  },
  value: {
    fontSize: tokens.fontSize.md,
    color: tokens.colors.primary,
    fontWeight: tokens.fontWeight.bold,
  },
  activeBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(169,4,172,0.85)',
    borderRadius: 99,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  activeBadgeText: {
    color: tokens.colors.white,
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  dotActive: {
    width: 20,
    borderRadius: 3,
    backgroundColor: tokens.colors.primary,
  },
});
