import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import DeviceFrame from '../components/DeviceFrame';
import PrimaryButton from '../components/PrimaryButton';
import Card from '../components/Card';

/**
 * QuizTimeoutScreen - ACTUAL DATA VERSION ✅
 * 
 * Timeout from prototype with:
 * - Hourglass icon & "Time's Up!" message
 * - Correct answer display
 * - Tips for next time
 */

interface QuizTimeoutScreenProps {
  correctAnswer?: string;
  onNavigate?: (screen: string) => void;
}

export const QuizTimeoutScreen: React.FC<QuizTimeoutScreenProps> = ({
  correctAnswer = 'Option B',
  onNavigate,
}) => {
  return (
    <DeviceFrame>
      <View style={styles.container}>
        {/* Timeout Icon */}
        <View style={styles.header}>
          <Text style={styles.hourglass}>⏱️</Text>
          <Text style={styles.title}>Time's Up!</Text>
          <Text style={styles.subtitle}>
            You ran out of time on this question
          </Text>
        </View>

        {/* Content Card */}
        <Card variant="elevated" padding="lg">
          {/* Correct Answer */}
          <View style={styles.answerSection}>
            <Text style={styles.answerLabel}>The Correct Answer</Text>
            <View style={styles.answerBox}>
              <Text style={styles.answerValue}>{correctAnswer}</Text>
            </View>
          </View>

          {/* Tips */}
          <View style={styles.tipsBox}>
            <Text style={styles.tipsTitle}>Tips for Next Time:</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Read each option carefully before answering</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Eliminate obviously wrong answers first</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Trust your instincts and don't second-guess</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Practice with timed quizzes to improve speed</Text>
            </View>
          </View>

          {/* Buttons */}
          <View style={styles.buttonGroup}>
            <PrimaryButton
              label="Next Question"
              onPress={() => onNavigate?.('quiz')}
              size="lg"
            />
            <PrimaryButton
              label="View Results"
              onPress={() => onNavigate?.('results')}
              size="lg"
              variant="secondary"
            />
          </View>
        </Card>
      </View>
    </DeviceFrame>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.white,
    justifyContent: 'center',
    paddingHorizontal: tokens.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: tokens.spacing.xl,
  },
  hourglass: {
    fontSize: 80,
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
  answerSection: {
    marginBottom: tokens.spacing.lg,
  },
  answerLabel: {
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.textSecondary,
    marginBottom: tokens.spacing.sm,
    textTransform: 'uppercase',
  },
  answerBox: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderWidth: 1,
    borderColor: tokens.colors.green,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
  },
  answerValue: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.green,
    textAlign: 'center',
  },
  tipsBox: {
    backgroundColor: tokens.colors.grayLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginBottom: tokens.spacing.lg,
  },
  tipsTitle: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.md,
  },
  tipItem: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
    marginBottom: tokens.spacing.sm,
  },
  tipBullet: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.purple,
    fontWeight: tokens.fontWeight.bold,
  },
  tipText: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  buttonGroup: {
    gap: tokens.spacing.md,
  },
});
