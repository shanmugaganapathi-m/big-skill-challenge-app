import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { Card } from './Card';

/**
 * PaymentSuccessScreen - ACTUAL DATA VERSION ✅
 * 
 * Success confirmation from prototype with:
 * - "Payment Successful" with checkmark
 * - Payment Receipt section
 * - "What Happens Next?" steps
 * - Important notice about entry recording
 */

interface PaymentSuccessScreenProps {
  onNavigate?: (screen: string) => void;
}

export const PaymentSuccessScreen: React.FC<PaymentSuccessScreenProps> = ({
  onNavigate,
}) => {
  const transactionId = 'TXN-' + Math.random().toString(36).substring(7).toUpperCase();
  const currentDate = new Date().toLocaleDateString('en-AU');

  return (
    <DeviceFrame>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Success Icon */}
        <View style={styles.header}>
          <Text style={styles.checkmark}>✓</Text>
          <Text style={styles.statusTitle}>✅ Payment Confirmed</Text>
          <Text style={styles.subtitle}>Payment Successful</Text>
          <Text style={styles.message}>Your payment has been received and recorded.</Text>
        </View>

        {/* Receipt Card */}
        <Card variant="elevated" padding="lg">
          <Text style={styles.receiptTitle}>Payment Receipt</Text>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Transaction ID</Text>
            <Text style={styles.receiptValue}>{transactionId}</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Competition</Text>
            <Text style={styles.receiptValue}>The Big Skill Challenge™</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Amount</Text>
            <Text style={styles.receiptValue}>A$2.99</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Date</Text>
            <Text style={styles.receiptValue}>{currentDate}</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Prize</Text>
            <Text style={styles.receiptValue}>BMW X5 SUV</Text>
          </View>
        </Card>

        {/* Next Steps */}
        <Card variant="default" padding="lg">
          <Text style={styles.nextStepsTitle}>What Happens Next?</Text>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Proceed to Creative Submission</Text>
              <Text style={styles.stepDesc}>
                You may now begin the qualification quiz.
              </Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Answer the Tie-Breaker Question</Text>
              <Text style={styles.stepDesc}>
                In 25 words or less, why do you deserve to win?
              </Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Submit Your Response</Text>
              <Text style={styles.stepDesc}>
                Our judges will evaluate your creative entry.
              </Text>
            </View>
          </View>
        </Card>

        {/* Important Notice */}
        <Card variant="ghost" padding="lg">
          <View style={styles.importantBox}>
            <Text style={styles.importantTitle}>⚠️ Important — Before You Begin</Text>
            <Text style={styles.importantText}>
              Payment is processed into a designated competition trust account. Entries are recorded upon successful quiz completion and creative submission.
            </Text>
          </View>
        </Card>

        {/* Continue Button */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            label="Continue to Quiz"
            onPress={() => onNavigate?.('quiz')}
            size="lg"
          />
        </View>
      </ScrollView>
    </DeviceFrame>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: tokens.color.white,
    padding: tokens.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  checkmark: {
    fontSize: 60,
    marginBottom: tokens.spacing.md,
  },
  statusTitle: {
    fontSize: tokens.typography.fontSize.lg,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.sm,
    textAlign: 'center',
  },
  message: {
    fontSize: tokens.typography.fontSize.base,
    color: tokens.color.textSecondary,
    textAlign: 'center',
  },
  receiptTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.lg,
    textTransform: 'uppercase',
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: tokens.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.grayBorder,
  },
  receiptLabel: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    fontWeight: tokens.typography.fontWeight.semibold,
  },
  receiptValue: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textPrimary,
    fontWeight: tokens.typography.fontWeight.bold,
  },
  nextStepsTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.lg,
    textTransform: 'uppercase',
  },
  stepContainer: {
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
  importantBox: {
    backgroundColor: tokens.color.grayLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
  },
  importantTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.sm,
  },
  importantText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    lineHeight: 20,
  },
  buttonContainer: {
    marginVertical: tokens.spacing.xl,
  },
});
