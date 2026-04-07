import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import DeviceFrame from '../components/DeviceFrame';
import PrimaryButton from '../components/PrimaryButton';
import Badge from '../components/Badge';
import Card from '../components/Card';

/**
 * EntryAcceptedScreen - ACTUAL DATA VERSION ✅
 * 
 * Entry confirmation from prototype with:
 * - "Entry Accepted!" title
 * - Official Entry Details section
 * - Status: "Active & Verified"
 * - Entry ID: #BSC-882-9910
 * - "What happens now?" section
 */

interface EntryAcceptedScreenProps {
  entryId?: string;
  onNavigate?: (screen: string) => void;
}

export const EntryAcceptedScreen: React.FC<EntryAcceptedScreenProps> = ({
  entryId = '#BSC-' + Math.random().toString(36).substring(2, 5).toUpperCase() + '-' + Math.floor(Math.random() * 9000 + 1000),
  onNavigate,
}) => {
  const submissionDate = new Date().toLocaleDateString('en-AU');

  return (
    <DeviceFrame>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.celebration}>🎉</Text>
          <Text style={styles.title}>Entry Accepted!</Text>
          <Text style={styles.subtitle}>
            Thank you for participating in The Big Skill Challenge™.
          </Text>
        </View>

        {/* Official Entry Details */}
        <Card variant="elevated" padding="lg">
          <Text style={styles.detailsTitle}>Official Entry Details</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Entry ID</Text>
            <Text style={styles.detailValue}>{entryId}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Submission Date</Text>
            <Text style={styles.detailValue}>{submissionDate}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status</Text>
            <View style={styles.statusBadgeContainer}>
              <Badge label="Active & Verified" variant="success" />
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Competition</Text>
            <Text style={styles.detailValue}>The Big Skill Challenge™</Text>
          </View>
        </Card>

        {/* What Happens Now */}
        <Card variant="default" padding="lg">
          <Text style={styles.nextStepsTitle}>What happens now?</Text>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Judging Process</Text>
              <Text style={styles.stepDesc}>
                Our judges will review all qualified entries based on creativity and fit.
              </Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Shortlist Announcement</Text>
              <Text style={styles.stepDesc}>
                Finalists will be announced within 7-10 business days.
              </Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Winner Confirmation</Text>
              <Text style={styles.stepDesc}>
                The winner will be notified and announced publicly.
              </Text>
            </View>
          </View>
        </Card>

        {/* Important Info */}
        <Card variant="ghost" padding="lg">
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>ℹ️ Important</Text>
            <Text style={styles.infoText}>
              Please save your entry ID for your records. You can track your entry status and view results using this ID.
            </Text>
          </View>
        </Card>

        {/* CTA */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            label="View Dashboard"
            onPress={() => onNavigate?.('dashboard')}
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
    backgroundColor: tokens.colors.white,
    padding: tokens.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  celebration: {
    fontSize: 60,
    marginBottom: tokens.spacing.md,
  },
  title: {
    fontSize: tokens.fontSize['2xl'],
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.textSecondary,
    textAlign: 'center',
  },
  detailsTitle: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.lg,
    textTransform: 'uppercase',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: tokens.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.grayBorder,
  },
  detailLabel: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.textSecondary,
    fontWeight: tokens.fontWeight.semibold,
  },
  detailValue: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.textPrimary,
    fontWeight: tokens.fontWeight.bold,
  },
  statusBadgeContainer: {
    alignItems: 'flex-end',
  },
  nextStepsTitle: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.textPrimary,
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
    backgroundColor: tokens.colors.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    color: tokens.colors.white,
    fontWeight: tokens.fontWeight.black,
    fontSize: tokens.fontSize.base,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.xs,
  },
  stepDesc: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.textSecondary,
    lineHeight: 20,
  },
  infoBox: {
    backgroundColor: tokens.colors.grayLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
  },
  infoTitle: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.sm,
  },
  infoText: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.textSecondary,
    lineHeight: 20,
  },
  buttonContainer: {
    marginVertical: tokens.spacing.xl,
  },
});
