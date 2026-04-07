import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';

export default function DeviceStatusBar() {
  return (
    <View style={styles.bar}>
      <View style={styles.notch}>
        <View style={styles.speaker} />
        <View style={styles.cam} />
      </View>
      <Text style={styles.time}>9:41</Text>
      <View style={styles.icons}>
        {/* Signal bars (simplified) */}
        <View style={styles.iconGroup}>
          <View style={[styles.signalBar, { height: 4 }]} />
          <View style={[styles.signalBar, { height: 7 }]} />
          <View style={[styles.signalBar, { height: 9 }]} />
          <View style={[styles.signalBar, { height: 11, opacity: 0.35 }]} />
        </View>
        {/* Battery */}
        <View style={styles.battery}>
          <View style={styles.batteryFill} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: tokens.device.statusBarHeight,
    backgroundColor: tokens.colors.statusBar,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingBottom: 10,
    position: 'relative',
    flexShrink: 0,
  },
  notch: {
    position: 'absolute',
    top: 0,
    left: '50%',
    marginLeft: -63,
    width: 126,
    height: 36,
    backgroundColor: tokens.colors.darkBg,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    zIndex: 10,
  },
  speaker: {
    width: 64,
    height: 5,
    backgroundColor: '#1a1a30',
    borderRadius: 3,
  },
  cam: {
    width: 12,
    height: 12,
    backgroundColor: '#1a1a30',
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#252545',
  },
  time: {
    fontSize: 15,
    fontWeight: '600',
    color: tokens.colors.white,
    letterSpacing: -0.3,
    lineHeight: 18,
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  signalBar: {
    width: 3,
    backgroundColor: tokens.colors.white,
    borderRadius: 1,
  },
  battery: {
    width: 22,
    height: 11,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    padding: 1.5,
    marginLeft: 2,
  },
  batteryFill: {
    flex: 1,
    width: '75%',
    backgroundColor: tokens.colors.white,
    borderRadius: 1.5,
  },
});
