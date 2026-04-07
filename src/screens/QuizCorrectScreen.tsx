import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { Card } from './Card';
import { Badge } from './Badge';

/**
 * QuizCorrectScreen - ACTUAL DATA VERSION ✅
 * 
 * Correct answer from prototype with:
 * - "Qualification Successful!"
 * - Checkmark icon
 * - Points earned
 * - Progress to next
 */

interface QuizCorrectScreenProps {
  questionNumber?: number;
  totalQuestions?: number;
  pointsEarned?: number;
  onNavigate?: (screen: string) => void;
}

export const QuizCorrectScreen: React.FC<QuizCorrectScreenProps> = ({
  questionNumber = 1,
  totalQuestions = 10,
  pointsEarned = 10,
  onNavigate,
}) => {
  const currentScore = questionNumber * pointsEarned;
  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <DeviceFrame>
      <View style={styles.container}>
        {/* Success Icon */}
        <View style={styles.header}>
          <Text style={styles.checkmark}>✓</Text>
          <Text style={styles.title}>Qualification Successful!</Text>
          <Text style={styles.subtitle}>Congratulations! You've passed the skill challenge.</Text>
        </View>

        {/* Content Card */}
        <Card variant="elevated" padding="lg">
          {/* Points Earned */}
          <View style={styles.pointsContainer}>
            <Text style={styles.pointsLabel}>Points Earned</Text>
            <Text style={styles.pointsValue}>+{pointsEarned}</Text>
            <Text style={styles.pointsSubtext}>on this question</Text>
          </View>

          {/* Current Score */}
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreLabel}>Current Score</Text>
            <Text style={styles.scoreValue}>{currentScore}</Text>
            <Text style={styles.scoreSubtext}>{questionNumber} / {totalQuestions} correct</Text>
          </View>

          {/* Progress */}
          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>{progress.toFixed(0)}% Complete</Text>
          </View>

          {/* Motivational Message */}
          <View style={styles.motivationBox}>
            <Text style={styles.motivationText}>
              "The expert in anything was once a beginner." — Helen Hayes
            </Text>
          </View>

          {/* Next Button */}
          <PrimaryButton
            label={questionNumber === totalQuestions ? 'View Results' : 'Next Question'}
            onPress={() => 
              questionNumber === totalQuestions 
                ? onNavigate?.('entry-accepted')
                : onNavigate?.('quiz')
            }
            size="lg"
          />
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
  checkmark: {
    fontSize: 80,
    color: tokens.color.green,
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
  pointsContainer: {
    alignItems: 'center',
    paddingVertical: tokens.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.grayBorder,
    marginBottom: tokens.spacing.lg,
  },
  pointsLabel: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.sm,
    textTransform: 'uppercase',
    fontWeight: tokens.typography.fontWeight.bold,
  },
  pointsValue: {
    fontSize: tokens.typography.fontSize['3xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.green,
    marginBottom: tokens.spacing.xs,
  },
  pointsSubtext: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  scoreLabel: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.sm,
    textTransform: 'uppercase',
    fontWeight: tokens.typography.fontWeight.bold,
  },
  scoreValue: {
    fontSize: tokens.typography.fontSize['3xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.xs,
  },
  scoreSubtext: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
  },
  progressSection: {
    marginBottom: tokens.spacing.lg,
  },
  progressBar: {
    height: 8,
    backgroundColor: tokens.color.grayLight,
    borderRadius: tokens.radius.full,
    overflow: 'hidden',
    marginBottom: tokens.spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: tokens.color.green,
  },
  progressText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    textAlign: 'center',
  },
  motivationBox: {
    backgroundColor: tokens.color.purpleLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginBottom: tokens.spacing.lg,
  },
  motivationText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.purple,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 20,
  },
});
