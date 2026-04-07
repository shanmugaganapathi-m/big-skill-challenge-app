import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { Card } from './Card';
import { Badge } from './Badge';

/**
 * LandingScreen - ACTUAL DATA VERSION ✅
 * 
 * Homepage with ACTUAL content from the prototype:
 * - Current Prize: ₹28 Cr (Bugatti Chiron)
 * - Next Prize: ₹30 Cr (Mercedes-AMG GT)
 * - Brands: Jaguar, Lamborghini, Bentley, BMW, Aston Martin, Ferrari, Audi
 * - Entry Fee: A$2.99
 * - 4-Step Process (exact from prototype)
 * - AI Features: Deterministic, Trust, Sealed, Verified
 * - Previous Winner: ₹10 Cr (Mercedes-Benz AMG GT)
 */

interface LandingScreenProps {
  onNavigate?: (screen: string) => void;
}

const BRANDS = [
  { name: 'Jaguar', emoji: '🐆' },
  { name: 'Lamborghini', emoji: '🏎️' },
  { name: 'Bentley', emoji: '⚜️' },
  { name: 'BMW', emoji: '🏎️' },
  { name: 'Aston Martin', emoji: '🚗' },
  { name: 'Ferrari', emoji: '🔴' },
  { name: 'Audi', emoji: '◯' },
];

const STEPS = [
  {
    number: 1,
    title: 'Register & Pay',
    description: 'Create account and purchase entries.',
  },
  {
    number: 2,
    title: 'Complete the Quiz',
    description: 'Pass a timed, skill-based challenge.',
  },
  {
    number: 3,
    title: '25-Word Entry',
    description: 'Respond to the prompt for AI evaluation.',
  },
  {
    number: 4,
    title: 'Independent Judging',
    description: 'Verification and winner confirmation.',
  },
];

const AI_FEATURES = [
  { name: 'Deterministic', icon: '⚙️' },
  { name: 'Trust', icon: '🤝' },
  { name: 'Sealed', icon: '🔐' },
  { name: 'Verified', icon: '✓' },
];

export const LandingScreen: React.FC<LandingScreenProps> = ({ onNavigate }) => {
  const [days, setDays] = React.useState(7);
  const [hours, setHours] = React.useState(12);
  const [minutes, setMinutes] = React.useState(30);
  const [seconds, setSeconds] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => {
        if (s > 0) return s - 1;
        setMinutes((m) => {
          if (m > 0) return m - 1;
          setHours((h) => {
            if (h > 0) return h - 1;
            setDays((d) => (d > 0 ? d - 1 : 0));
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
    <DeviceFrame>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header with Logo */}
        <View style={styles.header}>
          <Text style={styles.logo}>⭐ THE BIG SKILL CHALLENGE</Text>
          <Text style={styles.poweredBy}>Powered by Lucid Engine AI</Text>
        </View>

        {/* Prize Cars Showcase */}
        <View style={styles.prizeHeroSection}>
          <Text style={styles.prizeHeading}>🏆 PRIZE SHOWCASE</Text>
          <View style={styles.carsPlaceholder}>
            <Text style={styles.carsEmoji}>🚗 🏎️ 🏎️</Text>
          </View>
        </View>

        {/* Current Prize & Next Prize Card */}
        <Card variant="elevated" padding="lg">
          <View style={styles.prizeSection}>
            <View style={styles.currentPrizeBox}>
              <Text style={styles.prizeLabel}>CURRENT PRIZE</Text>
              <Text style={styles.prizeAmount}>
                ₹28 <Text style={styles.crore}>Cr.</Text>
              </Text>
              <View style={styles.carImagePlaceholder}>
                <Text style={styles.carIcon}>🏎️</Text>
              </View>
              <Text style={styles.carModel}>Bugatti Chiron</Text>
            </View>

            <View style={styles.nextPrizeBox}>
              <Text style={styles.prizeLabel}>NEXT PRIZE</Text>
              <Text style={styles.prizeAmount}>
                ₹30 <Text style={styles.crore}>Cr.</Text>
              </Text>
              <View style={styles.carImagePlaceholder}>
                <Text style={styles.carIcon}>🏎️</Text>
              </View>
              <Text style={styles.carModel}>Mercedes-AMG GT</Text>
            </View>
          </View>
        </Card>

        {/* CTA Button */}
        <View style={styles.ctaContainer}>
          <PrimaryButton
            label="ENTER NOW — A$2.99"
            onPress={() => onNavigate?.('register')}
            size="lg"
          />
          <Text style={styles.fineText}>A$2.99 per entry · Max 10 entries · Skill-based</Text>
        </View>

        {/* Brands Section */}
        <Card variant="default" padding="lg">
          <Text style={styles.brandsTitle}>Win big with these featured brands.</Text>
          <View style={styles.brandsGrid}>
            {BRANDS.map((brand, idx) => (
              <View key={idx} style={styles.brandCard}>
                <Text style={styles.brandEmoji}>{brand.emoji}</Text>
                <Text style={styles.brandName}>{brand.name}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Journey Section */}
        <Card variant="ghost" padding="lg">
          <Text style={styles.journeyTitle}>Your Journey to Winning: The 4-Step Process</Text>
          
          <Text style={styles.phaseTitle}>Phase 1: Qualification & Entry</Text>
          {STEPS.slice(0, 2).map((step) => (
            <View key={step.number} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.number}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.description}</Text>
              </View>
            </View>
          ))}

          <Text style={[styles.phaseTitle, { marginTop: tokens.spacing.lg }]}>Phase 2: Submission & Selection</Text>
          {STEPS.slice(2).map((step) => (
            <View key={step.number} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.number}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.description}</Text>
              </View>
            </View>
          ))}
        </Card>

        {/* AI Section */}
        <Card variant="elevated" padding="lg">
          <View style={styles.aiHeader}>
            <Text style={styles.aiLogo}>🤖</Text>
            <Text style={styles.aiTitle}>AI-Assisted.{'\n'}Verified.</Text>
          </View>
          <View style={styles.aiGrid}>
            {AI_FEATURES.map((feature, idx) => (
              <View key={idx} style={styles.aiCard}>
                <Text style={styles.aiIcon}>{feature.icon}</Text>
                <Text style={styles.aiLabel}>{feature.name}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Previous Winner */}
        <Card variant="default" padding="lg">
          <Badge label="PREVIOUS WINNER" variant="gold" />
          <Text style={styles.winnerCar}>Mercedes-Benz AMG GT</Text>
          <View style={styles.winnerImagePlaceholder}>
            <Text style={styles.winnerEmoji}>👤</Text>
          </View>
          <Text style={styles.winnerPrize}>₹10 <Text style={styles.crore}>Cr.</Text></Text>
          <View style={styles.winnerCarImagePlaceholder}>
            <Text style={styles.carIcon}>🏎️</Text>
          </View>
        </Card>

        {/* Countdown Footer */}
        <View style={styles.countdownSection}>
          <Text style={styles.countdownLabel}>Closes In</Text>
          <Text style={styles.countdown}>
            {String(days).padStart(2, '0')}:{String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </Text>
          <TouchableOpacity 
            style={styles.signInButton}
            onPress={() => onNavigate?.('register')}
          >
            <Text style={styles.signInText}>SIGN IN</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </DeviceFrame>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: tokens.color.white,
    paddingHorizontal: tokens.spacing.lg,
  },
  header: {
    marginTop: tokens.spacing.lg,
    marginBottom: tokens.spacing.xl,
    alignItems: 'center',
  },
  logo: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.xs,
    textAlign: 'center',
  },
  poweredBy: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    textAlign: 'center',
  },
  prizeHeroSection: {
    marginBottom: tokens.spacing.lg,
    alignItems: 'center',
  },
  prizeHeading: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.md,
  },
  carsPlaceholder: {
    height: 150,
    backgroundColor: tokens.color.grayLight,
    borderRadius: tokens.radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carsEmoji: {
    fontSize: 60,
  },
  prizeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: tokens.spacing.md,
  },
  currentPrizeBox: {
    flex: 1,
    alignItems: 'center',
  },
  nextPrizeBox: {
    flex: 1,
    alignItems: 'center',
  },
  prizeLabel: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.sm,
    textTransform: 'uppercase',
  },
  prizeAmount: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.md,
  },
  crore: {
    fontSize: tokens.typography.fontSize.base,
  },
  carImagePlaceholder: {
    width: 80,
    height: 60,
    backgroundColor: tokens.color.grayLight,
    borderRadius: tokens.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: tokens.spacing.sm,
  },
  carIcon: {
    fontSize: 40,
  },
  carModel: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    textAlign: 'center',
    fontWeight: tokens.typography.fontWeight.semibold,
  },
  ctaContainer: {
    marginVertical: tokens.spacing.lg,
  },
  fineText: {
    fontSize: tokens.typography.fontSize.xs,
    color: tokens.color.textSecondary,
    textAlign: 'center',
    marginTop: tokens.spacing.sm,
  },
  brandsTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.lg,
    textAlign: 'center',
  },
  brandsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: tokens.spacing.md,
  },
  brandCard: {
    alignItems: 'center',
    width: '30%',
  },
  brandEmoji: {
    fontSize: 32,
    marginBottom: tokens.spacing.sm,
  },
  brandName: {
    fontSize: tokens.typography.fontSize.xs,
    color: tokens.color.textSecondary,
    textAlign: 'center',
    fontWeight: tokens.typography.fontWeight.semibold,
  },
  journeyTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.lg,
    textAlign: 'center',
  },
  phaseTitle: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.md,
    textTransform: 'uppercase',
  },
  stepCard: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
    marginBottom: tokens.spacing.lg,
  },
  stepNumber: {
    width: 36,
    height: 36,
    borderRadius: tokens.radius.full,
    backgroundColor: tokens.color.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    color: tokens.color.white,
    fontWeight: tokens.typography.fontWeight.black,
    fontSize: tokens.typography.fontSize.base,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.xs,
  },
  stepDesc: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
  },
  aiHeader: {
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  aiLogo: {
    fontSize: 40,
    marginBottom: tokens.spacing.sm,
  },
  aiTitle: {
    fontSize: tokens.typography.fontSize.lg,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    textAlign: 'center',
    lineHeight: tokens.typography.lineHeight.tight * tokens.typography.fontSize.lg,
  },
  aiGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  aiCard: {
    alignItems: 'center',
    flex: 1,
  },
  aiIcon: {
    fontSize: 32,
    marginBottom: tokens.spacing.sm,
  },
  aiLabel: {
    fontSize: tokens.typography.fontSize.xs,
    color: tokens.color.textSecondary,
    textAlign: 'center',
    fontWeight: tokens.typography.fontWeight.semibold,
  },
  winnerCar: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    textAlign: 'center',
    marginBottom: tokens.spacing.md,
  },
  winnerImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: tokens.color.grayLight,
    borderRadius: tokens.radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: tokens.spacing.md,
  },
  winnerEmoji: {
    fontSize: 40,
  },
  winnerPrize: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.gold,
    textAlign: 'center',
    marginBottom: tokens.spacing.md,
  },
  winnerCarImagePlaceholder: {
    height: 100,
    backgroundColor: tokens.color.grayLight,
    borderRadius: tokens.radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countdownSection: {
    marginVertical: tokens.spacing.xl,
    alignItems: 'center',
  },
  countdownLabel: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.md,
  },
  countdown: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.lg,
    fontFamily: 'monospace',
  },
  signInButton: {
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    backgroundColor: tokens.color.purple,
    borderRadius: tokens.radius.full,
  },
  signInText: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.white,
  },
});
