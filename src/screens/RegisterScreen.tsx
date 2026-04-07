import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { PrimaryButton } from './PrimaryButton';
import { InputField } from './InputField';
import { Checkbox } from './Checkbox';
import { ProgressBar } from './ProgressBar';
import { Card } from './Card';
import { Toast } from './Toast';

/**
 * RegisterScreen - ACTUAL DATA VERSION ✅
 * 
 * Registration form from prototype with:
 * - Tabs: Create Account & Log In
 * - Fields: Email, Password
 * - Confirmations:
 *   ✓ I confirm I am 18 years or older
 *   ✓ I agree to Terms and Conditions and Competition Rules
 */

interface RegisterScreenProps {
  onSuccess?: (data: any) => void;
  onNavigate?: (screen: string) => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onSuccess,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'login'>('create');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm18, setConfirm18] = useState(false);
  const [confirmTerms, setConfirmTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirm18) {
      newErrors.confirm18 = 'You must confirm you are 18 or older';
    }

    if (!confirmTerms) {
      newErrors.confirmTerms = 'You must accept Terms and Conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateAccount = async () => {
    if (!validateForm()) {
      setToastMessage('Please fix the errors above');
      setToastVisible(true);
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setToastMessage('Account created successfully!');
      setToastVisible(true);
      onSuccess?.({ email, password, confirm18, confirmTerms });
    } catch (err) {
      setToastMessage('Registration failed. Please try again.');
      setToastVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogIn = async () => {
    if (!email || !password) {
      setToastMessage('Please enter email and password');
      setToastVisible(true);
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setToastMessage('Logged in successfully!');
      setToastVisible(true);
      onSuccess?.({ email, password });
    } catch (err) {
      setToastMessage('Login failed. Please try again.');
      setToastVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DeviceFrame>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Create Account</Text>
          <Text style={styles.headerSubtitle}>Join The Big Skill Challenge™ to enter</Text>
        </View>

        {/* Progress */}
        <ProgressBar value={25} max={100} label="Step 1 of 4" />

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'create' && styles.tabActive]}
            onPress={() => setActiveTab('create')}
          >
            <Text style={[styles.tabText, activeTab === 'create' && styles.tabTextActive]}>
              Create Account
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'login' && styles.tabActive]}
            onPress={() => setActiveTab('login')}
          >
            <Text style={[styles.tabText, activeTab === 'login' && styles.tabTextActive]}>
              Log In
            </Text>
          </TouchableOpacity>
        </View>

        {/* Create Account Tab */}
        {activeTab === 'create' && (
          <Card variant="default" padding="lg">
            <InputField
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              type="email"
              error={errors.email}
              required
            />

            <InputField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Create a password (min 8 characters)"
              type="password"
              error={errors.password}
              required
            />

            {/* Confirmations Required */}
            <Text style={styles.confirmationLabel}>Confirmations required</Text>

            <Checkbox
              checked={confirm18}
              onPress={setConfirm18}
              label="I confirm I am 18 years or older"
            />

            <Checkbox
              checked={confirmTerms}
              onPress={setConfirmTerms}
              label="I agree to the Terms and Conditions and Competition Rules"
            />

            {errors.confirm18 && (
              <Text style={styles.errorText}>{errors.confirm18}</Text>
            )}
            {errors.confirmTerms && (
              <Text style={styles.errorText}>{errors.confirmTerms}</Text>
            )}

            {/* Create Account Button */}
            <View style={styles.buttonContainer}>
              <PrimaryButton
                label={isLoading ? 'Creating Account...' : 'Create Account'}
                onPress={handleCreateAccount}
                disabled={isLoading}
                size="lg"
              />
            </View>

            {/* Already have account */}
            <TouchableOpacity
              onPress={() => setActiveTab('login')}
              style={styles.linkContainer}
            >
              <Text style={styles.linkText}>Already have an account? Log in here.</Text>
            </TouchableOpacity>
          </Card>
        )}

        {/* Log In Tab */}
        {activeTab === 'login' && (
          <Card variant="default" padding="lg">
            <InputField
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              type="email"
              required
            />

            <InputField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              type="password"
              required
            />

            {/* Log In Button */}
            <View style={styles.buttonContainer}>
              <PrimaryButton
                label={isLoading ? 'Logging In...' : 'Log In'}
                onPress={handleLogIn}
                disabled={isLoading}
                size="lg"
              />
            </View>

            {/* Create Account Link */}
            <TouchableOpacity
              onPress={() => setActiveTab('create')}
              style={styles.linkContainer}
            >
              <Text style={styles.linkText}>Don't have an account? Create one.</Text>
            </TouchableOpacity>
          </Card>
        )}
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
    marginBottom: tokens.spacing.lg,
  },
  headerTitle: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.sm,
  },
  headerSubtitle: {
    fontSize: tokens.typography.fontSize.base,
    color: tokens.color.textSecondary,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: tokens.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.grayBorder,
  },
  tab: {
    flex: 1,
    paddingVertical: tokens.spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    alignItems: 'center',
  },
  tabActive: {
    borderBottomColor: tokens.color.purple,
  },
  tabText: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.semibold,
    color: tokens.color.textSecondary,
  },
  tabTextActive: {
    color: tokens.color.purple,
  },
  confirmationLabel: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textSecondary,
    marginVertical: tokens.spacing.md,
    textTransform: 'uppercase',
  },
  errorText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.redBrand,
    marginTop: tokens.spacing.xs,
  },
  buttonContainer: {
    marginVertical: tokens.spacing.lg,
  },
  linkContainer: {
    alignItems: 'center',
    marginTop: tokens.spacing.md,
  },
  linkText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.purple,
    fontWeight: tokens.typography.fontWeight.semibold,
  },
});
