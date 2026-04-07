import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { Checkbox } from './Checkbox';
import { ProgressBar } from './ProgressBar';
import { Card } from './Card';
import { Toast } from './Toast';

/**
 * EligibilityScreen - ACTUAL DATA VERSION ✅
 * 
 * Eligibility confirmations from prototype with actual checkboxes:
 * ✓ I confirm I am eligible to enter this competition.
 * ✓ I understand a maximum of 10 entries is permitted per competition.
 * ✓ I acknowledge that this is a competition of skill, not chance.
 * 
 * Info: "Payment is processed into a designated competition trust account."
 */

interface EligibilityScreenProps {
  onSuccess?: (data: any) => void;
  onNavigate?: (screen: string) => void;
}

export const EligibilityScreen: React.FC<EligibilityScreenProps> = ({
  onSuccess,
  onNavigate,
}) => {
  const [eligible, setEligible] = useState(false);
  const [maxEntries, setMaxEntries] = useState(false);
  const [skillBased, setSkillBased] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const allConfirmed = eligible && maxEntries && skillBased;
  const confirmedCount = [eligible, maxEntries, skillBased].filter(Boolean).length;

  const handleContinue = async () => {
    if (!allConfirmed) {
      setToastMessage('Please confirm all items to continue');
      setToastVisible(true);
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setToastMessage('Eligibility confirmed!');
      setToastVisible(true);
      onSuccess?.({ eligible, maxEntries, skillBased });
    } catch (err) {
      setToastMessage('An error occurred. Please try again.');
      setToastVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DeviceFrame>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.icon}>✓</Text>
          <Text style={styles.title}>Entry Eligibility</Text>
          <Text style={styles.subtitle}>
            Please confirm the following before proceeding to payment.
          </Text>
        </View>

        {/* Progress */}
        <ProgressBar value={75} max={100} label="Step 3 of 4" />

        {/* Confirmations Card */}
        <Card variant="default" padding="lg">
          {/* Checkbox 1 */}
          <Checkbox
            checked={eligible}
            onPress={setEligible}
            label="I confirm I am eligible to enter this competition."
          />

          {/* Checkbox 2 */}
          <Checkbox
            checked={maxEntries}
            onPress={setMaxEntries}
            label="I understand a maximum of 10 entries is permitted per competition."
          />

          {/* Checkbox 3 */}
          <Checkbox
            checked={skillBased}
            onPress={setSkillBased}
            label="I acknowledge that this is a competition of skill, not chance."
          />

          {/* Status */}
          <View
            style={[
              styles.statusBox,
              allConfirmed ? styles.statusComplete : styles.statusPending,
            ]}
          >
            <Text style={styles.statusText}>
              ☑ {allConfirmed ? 'All items confirmed!' : `Please confirm all ${3 - confirmedCount} items above to continue.`}
            </Text>
          </View>

          {/* Continue Button */}
          <View style={styles.buttonContainer}>
            <PrimaryButton
              label={isLoading ? 'Continuing...' : 'Continue to Payment'}
              onPress={handleContinue}
              disabled={isLoading || !allConfirmed}
              size="lg"
            />
          </View>

          {/* Info Box */}
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>ℹ️ Important:</Text>
            <Text style={styles.infoText}>
              Payment is processed into a designated competition trust account. Entries are recorded upon successful quiz completion and creative submission.
            </Text>
          </View>
        </Card>

        {/* Footer */}
        <Text style={styles.footer}>Pure skill. One prize. One winner.</Text>
      </ScrollView>

      <Toast
        message={toastMessage}
        type={toastMessage.includes('confirmed') ? 'success' : 'error'}
        visible={toastVisible}
        onHide={() => setToastVisible(false)}
      />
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
  icon: {
    fontSize: 48,
    marginBottom: tokens.spacing.md,
  },
  title: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: tokens.typography.fontSize.base,
    color: tokens.color.textSecondary,
    textAlign: 'center',
  },
  statusBox: {
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginVertical: tokens.spacing.lg,
  },
  statusPending: {
    backgroundColor: tokens.color.grayLight,
  },
  statusComplete: {
    backgroundColor: tokens.color.purpleLight,
  },
  statusText: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.semibold,
    color: tokens.color.textPrimary,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: tokens.spacing.lg,
  },
  infoBox: {
    backgroundColor: tokens.color.grayLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginTop: tokens.spacing.lg,
  },
  infoTitle: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.xs,
  },
  infoText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    lineHeight: 20,
  },
  footer: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    textAlign: 'center',
    marginVertical: tokens.spacing.xl,
    fontStyle: 'italic',
  },
});
