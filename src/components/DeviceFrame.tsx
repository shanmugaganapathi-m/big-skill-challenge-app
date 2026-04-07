import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import DeviceStatusBar from './DeviceStatusBar';
import HomeIndicator from './HomeIndicator';
import { tokens } from '../core/tokens';

interface DeviceFrameProps {
  children: React.ReactNode;
  scrollable?: boolean;
  showHomeBar?: boolean;
  backgroundColor?: string;
}

export default function DeviceFrame({
  children,
  scrollable = true,
  showHomeBar = true,
  backgroundColor = tokens.colors.background,
}: DeviceFrameProps) {
  return (
    <View style={styles.frame}>
      <DeviceStatusBar />
      {scrollable ? (
        <ScrollView
          style={[styles.screen, { backgroundColor }]}
          contentContainerStyle={styles.screenContent}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.screen, styles.screenFlex, { backgroundColor }]}>
          {children}
        </View>
      )}
      {showHomeBar && <HomeIndicator />}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: tokens.device.width,
    borderRadius: 54,
    overflow: 'hidden',
    backgroundColor: tokens.colors.darkBg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 25 },
    shadowOpacity: 0.95,
    shadowRadius: 65,
    elevation: 30,
    alignSelf: 'center',
  },
  screen: {
    height: tokens.device.screenHeight,
  },
  screenFlex: {
    flex: 1,
  },
  screenContent: {
    flexGrow: 1,
  },
});
