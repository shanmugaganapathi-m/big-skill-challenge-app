import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { InputField } from './InputField';
import { ProgressBar } from './ProgressBar';
import { Card } from './Card';
import { Toast } from './Toast';

/**
 * EmailVerifyScreen - ACTUAL DATA VERSION ✅
 * 
 * OTP verification from prototype with:
 * - Message: "A verification code has been sent to your email address."
 * - Masked email display
 * - 6-digit OTP input
 * - Resend timer (60 seconds)
 * - Info: "Check your spam folder if you don't see it"
 */

interface EmailVerifyScreenProps {
  email?: string;
  onSuccess?: (data: any) => void;
  onNavigate?: (screen: string) => void;
}

export const EmailVerifyScreen: React.FC<EmailVerifyScreenProps> = ({
  email = 'j***@example.com',
  onSuccess,
  onNavigate,
}) => {
  const [otp, setOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setResendTimer(prev => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleVerify = async () => {
    if (otp.length !== 6) {
      setToastMessage('Please enter a 6-digit code');
      setToastVisible(true);
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setToastMessage('Email verified successfully!');
      setToastVisible(true);
      onSuccess?.({ otp });
    } catch (err) {
      setToastMessage('Verification failed. Please try again.');
      setToastVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setCanResend(false);
    setResendTimer(60);
    setToastMessage('Verification code sent to your email');
    setToastVisible(true);
  };

  return (
    <DeviceFrame>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.icon}>✉️</Text>
          <Text style={styles.title}>Verify Your Email</Text>
        </View>

        {/* Progress */}
        <ProgressBar value={50} max={100} label="Step 2 of 4" />

        {/* Content Card */}
        <Card variant="default" padding="lg">
          {/* Message */}
          <Text style={styles.message}>
            A verification code has been sent to your email address.
          </Text>

          {/* Email Display */}
          <View style={styles.emailBox}>
            <Text style={styles.emailText}>{email}</Text>
          </View>

          {/* OTP Input */}
          <InputField
            label="Enter 6-digit verification code"
            value={otp}
            onChangeText={setOtp}
            placeholder="000000"
            type="number"
            maxLength={6}
            required
          />

          {/* Verify Button */}
          <View style={styles.buttonContainer}>
            <PrimaryButton
              label={isLoading ? 'Verifying...' : 'Verify Email'}
              onPress={handleVerify}
              disabled={isLoading}
              size="lg"
            />
          </View>

          {/* Resend Code */}
          <View style={styles.resendContainer}>
            <Text style={styles.resendLabel}>Did not receive the code?</Text>
            {!canResend && resendTimer > 0 ? (
              <Text style={styles.resendTimer}>
                Resend in {resendTimer}s
              </Text>
            ) : (
              <PrimaryButton
                label="Resend Code"
                onPress={handleResend}
                size="sm"
              />
            )}
          </View>

          {/* Info */}
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              💡 Check your spam folder if you don't see it
            </Text>
          </View>
        </Card>
      </ScrollView>

      <Toast
        message={toastMessage}
        type={toastMessage.includes('success') ? 'success' : 'error'}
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
  message: {
    fontSize: tokens.typography.fontSize.base,
    color: tokens.color.textSecondary,
    textAlign: 'center',
    marginBottom: tokens.spacing.lg,
    lineHeight: 24,
  },
  emailBox: {
    backgroundColor: tokens.color.grayLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginBottom: tokens.spacing.lg,
  },
  emailText: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.semibold,
    color: tokens.color.textPrimary,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: tokens.spacing.lg,
  },
  resendContainer: {
    alignItems: 'center',
    paddingVertical: tokens.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.grayBorder,
  },
  resendLabel: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.sm,
  },
  resendTimer: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.purple,
  },
  infoBox: {
    backgroundColor: tokens.color.purpleLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginTop: tokens.spacing.lg,
  },
  infoText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.purple,
    textAlign: 'center',
  },
});
