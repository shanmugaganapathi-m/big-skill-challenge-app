import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

import { LandingScreen } from './screens/LandingScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { EmailVerifyScreen } from './screens/EmailVerifyScreen';
import { EligibilityScreen } from './screens/EligibilityScreen';
import { PaymentScreen } from './screens/PaymentScreen';
import { PaymentSuccessScreen } from './screens/PaymentSuccessScreen';
import { CreativeScreen } from './screens/CreativeScreen';
import QuizScreen from './screens/QuizScreen';
import { QuizCorrectScreen } from './screens/QuizCorrectScreen';
import { QuizIncorrectScreen } from './screens/QuizIncorrectScreen';
import { QuizTimeoutScreen } from './screens/QuizTimeoutScreen';
import { EntryAcceptedScreen } from './screens/EntryAcceptedScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { DashboardScreen } from './screens/DashboardScreen';

import type { ScreenName } from './core/types';

const SCREENS: { name: ScreenName; label: string }[] = [
  { name: 'Landing', label: 'Landing' },
  { name: 'Register', label: 'Register' },
  { name: 'EmailVerify', label: 'Email Verify' },
  { name: 'Eligibility', label: 'Eligibility' },
  { name: 'Payment', label: 'Payment' },
  { name: 'PaymentSuccess', label: 'Payment Success' },
  { name: 'Quiz', label: 'Quiz' },
  { name: 'QuizCorrect', label: 'Quiz Correct' },
  { name: 'QuizIncorrect', label: 'Quiz Incorrect' },
  { name: 'QuizTimeout', label: 'Quiz Timeout' },
  { name: 'Creative', label: 'Creative' },
  { name: 'EntryAccepted', label: 'Entry Accepted' },
  { name: 'Results', label: 'Results' },
  { name: 'Dashboard', label: 'Dashboard' },
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenName>('Landing');
  const scrollRef = useRef<ScrollView>(null);

  const navProps = { onNavigate: (s: ScreenName) => setActiveScreen(s) };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'Landing': return <LandingScreen {...navProps} />;
      case 'Register': return <RegisterScreen {...navProps} />;
      case 'EmailVerify': return <EmailVerifyScreen {...navProps} />;
      case 'Eligibility': return <EligibilityScreen {...navProps} />;
      case 'Payment': return <PaymentScreen {...navProps} />;
      case 'PaymentSuccess': return <PaymentSuccessScreen {...navProps} />;
      case 'Quiz': return <QuizScreen {...navProps} />;
      case 'QuizCorrect': return <QuizCorrectScreen {...navProps} />;
      case 'QuizIncorrect': return <QuizIncorrectScreen {...navProps} />;
      case 'QuizTimeout': return <QuizTimeoutScreen {...navProps} />;
      case 'Creative': return <CreativeScreen {...navProps} />;
      case 'EntryAccepted': return <EntryAcceptedScreen {...navProps} />;
      case 'Results': return <ResultsScreen {...navProps} />;
      case 'Dashboard': return <DashboardScreen {...navProps} />;
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      {/* Screen area */}
      <View style={styles.screenArea}>
        {renderScreen()}
      </View>

      {/* Navigation bar */}
      <View style={styles.navBar}>
        <Text style={styles.navBarTitle}>
          {SCREENS.find((s) => s.name === activeScreen)?.label ?? activeScreen}
        </Text>
        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.navScroll}
        >
          {SCREENS.map((s, i) => {
            const isActive = s.name === activeScreen;
            return (
              <TouchableOpacity
                key={s.name}
                style={[styles.navBtn, isActive && styles.navBtnActive]}
                onPress={() => setActiveScreen(s.name)}
                activeOpacity={0.8}
              >
                <Text style={styles.navNum}>{i + 1}</Text>
                <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                  {s.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0d0d22',
  },
  screenArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: '#f0f2f2',
  },
  navBar: {
    backgroundColor: '#1a1a30',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingTop: 8,
    paddingBottom: 12,
  },
  navBarTitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.5,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  navScroll: {
    paddingHorizontal: 12,
    gap: 6,
  },
  navBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
    minWidth: 72,
  },
  navBtnActive: {
    backgroundColor: '#7C3AED',
    borderColor: '#7C3AED',
  },
  navNum: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.4)',
    fontWeight: '700',
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '600',
    textAlign: 'center',
  },
  navLabelActive: {
    color: '#fff',
    fontWeight: '800',
  },
});
