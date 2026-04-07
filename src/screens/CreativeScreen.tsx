import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { InputField } from './InputField';
import { Card } from './Card';
import { Toast } from './Toast';

/**
 * CreativeScreen - ACTUAL DATA VERSION ✅
 * 
 * Creative submission from prototype with:
 * - Title: "The Tie-Breaker Question"
 * - Instruction: "In 25 words or less, why do you deserve to win the BMW X5 SUV?"
 * - Character count: 150 characters (approx 25 words)
 * - Pro Tips:
 *   - Be original and unique
 *   - Focus on how the prize would change your life
 *   - Check your spelling and grammar
 * - Button: "Submit Official Entry"
 */

interface CreativeScreenProps {
  onSuccess?: (data: any) => void;
  onNavigate?: (screen: string) => void;
}

export const CreativeScreen: React.FC<CreativeScreenProps> = ({
  onSuccess,
  onNavigate,
}) => {
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const MAX_CHARS = 150;
  const CHAR_LIMIT_VISUAL = 150;
  const APPROX_WORDS = Math.ceil((response.length / 150) * 25);

  const handleSubmit = async () => {
    if (!response.trim()) {
      setToastMessage('Please enter your response');
      setToastVisible(true);
      return;
    }

    if (response.length > MAX_CHARS) {
      setToastMessage('Response is too long');
      setToastVisible(true);
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setToastMessage('Entry submitted successfully!');
      setToastVisible(true);
      onSuccess?.({ response, characterCount: response.length });
    } catch (err) {
      setToastMessage('Submission failed. Please try again.');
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
          <Text style={styles.phaseLabel}>🏆 Final Phase</Text>
          <Text style={styles.title}>Creative Submission</Text>
          <Text style={styles.subtitle}>
            You have successfully passed the qualification quiz!
          </Text>
        </View>

        {/* Tie-Breaker Card */}
        <Card variant="elevated" padding="lg">
          <Text style={styles.instructionTitle}>The Tie-Breaker Question</Text>

          <View style={styles.instructionBox}>
            <Text style={styles.instruction}>
              In 25 words or less, why do you deserve to win the <Text style={styles.prizeHighlight}>BMW X5 SUV</Text>?
            </Text>
          </View>

          {/* Response Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Your Creative Response</Text>
            <View
              style={[
                styles.textarea,
                response.length > MAX_CHARS && styles.textareaError,
              ]}
            >
              <Text style={styles.textareaPlaceholder}>
                {response || 'Enter your creative response here...'}
              </Text>
            </View>

            {/* Character Count */}
            <View style={styles.countContainer}>
              <Text
                style={[
                  styles.countText,
                  response.length > MAX_CHARS && styles.countError,
                ]}
              >
                {response.length} / {CHAR_LIMIT_VISUAL} characters (approx {APPROX_WORDS} words)
              </Text>
            </View>
          </View>

          {/* Pro Tips */}
          <View style={styles.tipsContainer}>
            <Text style={styles.tipsTitle}>Pro Tips for Winning:</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Be original and unique</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Focus on how the prize would change your life</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Check your spelling and grammar</Text>
            </View>
          </View>

          {/* Submit Button */}
          <View style={styles.buttonContainer}>
            <PrimaryButton
              label={isLoading ? 'Submitting...' : 'Submit Official Entry'}
              onPress={handleSubmit}
              disabled={isLoading || !response.trim()}
              size="lg"
            />
          </View>

          {/* Loading Indicator */}
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={tokens.color.purple} />
              <Text style={styles.loadingText}>Submitting to judges...</Text>
            </View>
          )}
        </Card>
      </ScrollView>

      <Toast
        message={toastMessage}
        type={toastMessage.includes('successfully') ? 'success' : 'error'}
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
  phaseLabel: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.sm,
    textTransform: 'uppercase',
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
  instructionTitle: {
    fontSize: tokens.typography.fontSize.lg,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.md,
  },
  instructionBox: {
    backgroundColor: tokens.color.purpleLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginBottom: tokens.spacing.lg,
  },
  instruction: {
    fontSize: tokens.typography.fontSize.base,
    color: tokens.color.textPrimary,
    lineHeight: 22,
  },
  prizeHighlight: {
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.purple,
  },
  inputContainer: {
    marginBottom: tokens.spacing.lg,
  },
  label: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.semibold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.sm,
  },
  textarea: {
    borderWidth: 1,
    borderColor: tokens.color.grayBorder,
    borderRadius: tokens.radius.md,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    minHeight: 120,
    backgroundColor: tokens.color.grayLight,
    justifyContent: 'flex-start',
  },
  textareaError: {
    borderColor: tokens.color.redBrand,
    backgroundColor: tokens.color.grayLight,
  },
  textareaPlaceholder: {
    fontSize: tokens.typography.fontSize.base,
    color: tokens.color.textSecondary,
    lineHeight: 20,
  },
  countContainer: {
    marginTop: tokens.spacing.sm,
    alignItems: 'flex-end',
  },
  countText: {
    fontSize: tokens.typography.fontSize.xs,
    color: tokens.color.textSecondary,
  },
  countError: {
    color: tokens.color.redBrand,
    fontWeight: tokens.typography.fontWeight.bold,
  },
  tipsContainer: {
    backgroundColor: tokens.color.grayLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginBottom: tokens.spacing.lg,
  },
  tipsTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.md,
  },
  tipItem: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
    marginBottom: tokens.spacing.sm,
  },
  tipBullet: {
    fontSize: tokens.typography.fontSize.base,
    color: tokens.color.purple,
    fontWeight: tokens.typography.fontWeight.bold,
  },
  tipText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  buttonContainer: {
    marginVertical: tokens.spacing.lg,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: tokens.spacing.lg,
  },
  loadingText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    marginTop: tokens.spacing.md,
  },
});
