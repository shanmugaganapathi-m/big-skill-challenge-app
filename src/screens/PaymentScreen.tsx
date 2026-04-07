import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { InputField } from './InputField';
import { ProgressBar } from './ProgressBar';
import { Card } from './Card';
import { Toast } from './Toast';

/**
 * PaymentScreen - ACTUAL DATA VERSION ✅
 * 
 * Payment details from prototype with:
 * - Title: "The Big Skill Challenge™"
 * - Amount: A$2.99 (Australian Dollars)
 * - Item: "1 Competition Entry"
 * - Card form: Card Number, Cardholder, Expiry, CVV
 * - Info: "Payment information is encrypted and secure"
 */

interface PaymentScreenProps {
  onSuccess?: (data: any) => void;
  onNavigate?: (screen: string) => void;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({
  onSuccess,
  onNavigate,
}) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardholder, setCardholder] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const AMOUNT = 'A$2.99';

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 16);
    const formatted = cleaned.replace(/(\d{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  const formatExpiry = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length >= 2) {
      setExpiry(`${cleaned.slice(0, 2)}/${cleaned.slice(2)}`);
    } else {
      setExpiry(cleaned);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    const cardDigits = cardNumber.replace(/\s/g, '');
    if (!cardDigits || cardDigits.length !== 16) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }

    if (!cardholder) {
      newErrors.cardholder = 'Cardholder name is required';
    }

    if (!expiry || expiry.length !== 5) {
      newErrors.expiry = 'Expiry must be MM/YY';
    }

    if (!cvc || cvc.length < 3) {
      newErrors.cvc = 'CVC must be at least 3 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async () => {
    if (!validateForm()) {
      setToastMessage('Please fill in all payment details correctly');
      setToastVisible(true);
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      setToastMessage('Payment successful!');
      setToastVisible(true);
      onSuccess?.({ cardNumber, cardholder, expiry, cvc, amount: AMOUNT });
    } catch (err) {
      setToastMessage('Payment failed. Please try again.');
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
          <Text style={styles.icon}>🏆</Text>
          <Text style={styles.competitionName}>The Big Skill Challenge™</Text>
          <Text style={styles.website}>bigskillchallenge.com.au</Text>
        </View>

        {/* Progress */}
        <ProgressBar value={100} max={100} label="Step 4 of 4" />

        {/* Amount Card */}
        <Card variant="elevated" padding="lg">
          <View style={styles.amountSection}>
            <Text style={styles.amountLabel}>Amount</Text>
            <Text style={styles.amountValue}>{AMOUNT}</Text>
            <Text style={styles.amountDetail}>1 Competition Entry</Text>
          </View>
        </Card>

        {/* Payment Details Card */}
        <Card variant="default" padding="lg">
          <Text style={styles.sectionTitle}>PAYMENT DETAILS</Text>

          <InputField
            label="Card Number"
            value={cardNumber}
            onChangeText={formatCardNumber}
            placeholder="1234 5678 9012 3456"
            type="number"
            error={errors.cardNumber}
            required
          />

          <InputField
            label="Cardholder Name"
            value={cardholder}
            onChangeText={setCardholder}
            placeholder="Full Name"
            error={errors.cardholder}
            required
          />

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <InputField
                label="Expiry (MM/YY)"
                value={expiry}
                onChangeText={formatExpiry}
                placeholder="12/25"
                type="number"
                error={errors.expiry}
                required
              />
            </View>
            <View style={styles.halfWidth}>
              <InputField
                label="CVC"
                value={cvc}
                onChangeText={setCvc}
                placeholder="123"
                type="number"
                maxLength={4}
                error={errors.cvc}
                required
              />
            </View>
          </View>

          {/* Pay Button */}
          <View style={styles.buttonContainer}>
            <PrimaryButton
              label={isLoading ? 'Processing...' : `Pay ${AMOUNT}`}
              onPress={handlePayment}
              disabled={isLoading}
              size="lg"
            />
          </View>

          {/* Security Info */}
          <View style={styles.securityBox}>
            <Text style={styles.securityText}>
              🔒 Your payment information is encrypted and secure
            </Text>
          </View>
        </Card>
      </ScrollView>

      <Toast
        message={toastMessage}
        type={toastMessage.includes('successful') ? 'success' : 'error'}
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
    fontSize: 40,
    marginBottom: tokens.spacing.sm,
  },
  competitionName: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.xs,
  },
  website: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
  },
  amountSection: {
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.sm,
    textTransform: 'uppercase',
    fontWeight: tokens.typography.fontWeight.bold,
  },
  amountValue: {
    fontSize: tokens.typography.fontSize['3xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.sm,
  },
  amountDetail: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
  },
  sectionTitle: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.lg,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  buttonContainer: {
    marginVertical: tokens.spacing.lg,
  },
  securityBox: {
    backgroundColor: tokens.color.purpleLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    marginTop: tokens.spacing.lg,
  },
  securityText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.purple,
    textAlign: 'center',
    fontWeight: tokens.typography.fontWeight.semibold,
  },
});
