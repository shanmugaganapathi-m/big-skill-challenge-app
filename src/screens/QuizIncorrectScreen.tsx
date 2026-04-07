import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { Card } from './Card';

/**
 * QuizIncorrectScreen - ACTUAL DATA VERSION ✅
 * 
 * Incorrect answer from prototype with:
 * - X icon & "Incorrect Answer" title
 * - Your answer vs correct answer comparison
 * - Explanation
 * - "What happens next" section
 */

interface QuizIncorrectScreenProps {
  userAnswer?: string;
  correctAnswer?: string;
  explanation?: string;
  onNavigate?: (screen: string) => void;
}

export const QuizIncorrectScreen: React.FC<QuizIncorrectScreenProps> = ({
  userAnswer = 'Option A',
  correctAnswer = 'Option C',
  explanation = 'This is the correct explanation for why Option C is the right answer.',
  onNavigate,
}) => {
  return (
    <DeviceFrame>
      <View style={styles.container}>
        {/* Error Icon */}
        <View style={styles.header}>
          <Text style={styles.xmark}>✕</Text>
          <Text style={styles.title}>Incorrect Answer</Text>
        </View>

        {/* Content Card */}
        <Card variant="elevated" padding="lg">
          {/* Answer Comparison */}
          <View style={styles.comparisonContainer}>
            {/* Your Answer */}
            <View style={styles.answerBox}>
              <Text style={styles.answerLabel}>Your Answer</Text>
              <View style={[styles.answerContent, styles.incorrectAnswer]}>
                <Text style={styles.answerValue}>{userAnswer}</Text>
              </View>
            </View>

            {/* Correct Answer */}
            <View style={styles.answerBox}>
              <Text style={styles.answerLabel}>Correct Answer</Text>
              <View style={[styles.answerContent, styles.correctAnswer]}>
                <Text style={styles.answerValue}>{correctAnswer}</Text>
              </View>
            </View>
          </View>

          {/* Explanation */}
          <View style={styles.explanationBox}>
            <Text style={styles.explanationTitle}>Explanation</Text>
            <Text style={styles.explanationText}>{explanation}</Text>
          </View>

          {/* What Happens Next */}
          <View style={styles.nextStepsBox}>
            <Text style={styles.nextStepsTitle}>What happens next:</Text>
            <Text style={styles.nextStepsText}>
              You can review this question and try again, or proceed to see your overall results.
            </Text>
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
    backgroundColor: tokens.color.white,
    justifyContent: 'center',
    paddingHorizontal: tokens.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: tokens.spacing.xl,
  },
  xmark: {
    fontSize: 80,
    color: tokens.color.redBrand,
    marginBottom: tokens.spacing.md,
  },
  title: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.textPrimary,
    textAlign: 'center',
  },
  comparisonContainer: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
    marginBottom: tokens.spacing.lg,
  },
  answerBox: {
    flex: 1,
  },
  answerLabel: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.sm,
    textTransform: 'uppercase',
  },
  answerContent: {
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  incorrectAnswer: {
    backgroundColor: 'rgba(186, 0, 0, 0.1)',
    borderWidth: 1,
    borderColor: tokens.color.redBrand,
  },
  correctAnswer: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderWidth: 1,
    borderColor: tokens.color.green,
  },
  answerValue: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
  },
  explanationBox: {
    backgroundColor: tokens.color.grayLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginBottom: tokens.spacing.lg,
  },
  explanationTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.sm,
  },
  explanationText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    lineHeight: 20,
  },
  nextStepsBox: {
    backgroundColor: tokens.color.purpleLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginBottom: tokens.spacing.lg,
  },
  nextStepsTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.sm,
  },
  nextStepsText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.purple,
    lineHeight: 20,
  },
  buttonGroup: {
    gap: tokens.spacing.md,
  },
});
