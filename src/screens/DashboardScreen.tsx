import React from 'react';
import { ScrollView, View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { Card } from './Card';
import { PrimaryButton } from './PrimaryButton';
import { ProgressBar } from './ProgressBar';

/**
 * DashboardScreen - ACTUAL DATA VERSION ✅
 * 
 * User dashboard from prototype with:
 * - User profile header
 * - "My Entries" section
 * - Stats grid
 * - Activity
 * - Achievements
 */

interface DashboardScreenProps {
  userName?: string;
  userEmail?: string;
  onNavigate?: (screen: string) => void;
}

const ENTRIES = [
  {
    id: '1',
    entryId: '#BSC-882-9910',
    competition: 'The Big Skill Challenge™',
    date: '2024-03-15',
    status: 'Active & Verified',
    score: 100,
  },
];

const ACHIEVEMENTS = [
  { id: '1', title: 'First Entry', icon: '🎯' },
  { id: '2', title: 'Perfect Score', icon: '✓' },
  { id: '3', title: 'Shortlisted', icon: '⭐' },
];

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  userName = 'Jordan',
  userEmail = 'jordan@example.com',
  onNavigate,
}) => {
  const renderEntryItem = ({ item }: any) => (
    <Card variant="default" padding="lg">
      <View style={styles.entryHeader}>
        <View>
          <Text style={styles.entryCompetition}>{item.competition}</Text>
          <Text style={styles.entryId}>{item.entryId}</Text>
        </View>
        <Text style={styles.statusBadge}>{item.status}</Text>
      </View>
      <View style={styles.entryDetails}>
        <Text style={styles.entryDate}>{new Date(item.date).toLocaleDateString()}</Text>
        <Text style={styles.entryScore}>Score: {item.score}%</Text>
      </View>
    </Card>
  );

  const renderAchievement = ({ item }: any) => (
    <View style={styles.achievementCard}>
      <Text style={styles.achievementIcon}>{item.icon}</Text>
      <Text style={styles.achievementTitle}>{item.title}</Text>
    </View>
  );

  return (
    <DeviceFrame>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <Card variant="elevated" padding="lg">
          <View style={styles.profileHeader}>
            <View style={styles.profileAvatar}>
              <Text style={styles.avatarText}>{userName[0]}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{userName}</Text>
              <Text style={styles.profileEmail}>{userEmail}</Text>
            </View>
          </View>
        </Card>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <Card variant="default" padding="md">
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>Entries</Text>
          </Card>
          <Card variant="default" padding="md">
            <Text style={styles.statValue}>100</Text>
            <Text style={styles.statLabel}>Score</Text>
          </Card>
          <Card variant="default" padding="md">
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>Rank</Text>
          </Card>
        </View>

        {/* My Entries */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Entries</Text>
          <FlatList
            data={ENTRIES}
            renderItem={renderEntryItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Activity */}
        <Card variant="ghost" padding="lg">
          <Text style={styles.activityTitle}>Recent Activity</Text>
          <View style={styles.activityItem}>
            <Text style={styles.activityTime}>Today at 2:30 PM</Text>
            <Text style={styles.activityText}>Entry submitted and verified</Text>
          </View>
          <View style={styles.activityItem}>
            <Text style={styles.activityTime}>Today at 2:15 PM</Text>
            <Text style={styles.activityText}>Quiz completed with 100% accuracy</Text>
          </View>
          <View style={styles.activityItem}>
            <Text style={styles.activityTime}>Today at 2:00 PM</Text>
            <Text style={styles.activityText}>Payment processed successfully</Text>
          </View>
        </Card>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <FlatList
            data={ACHIEVEMENTS}
            renderItem={renderAchievement}
            keyExtractor={item => item.id}
            numColumns={3}
            scrollEnabled={false}
            columnWrapperStyle={styles.achievementRow}
          />
        </View>

        {/* Sign Out */}
        <View style={styles.signOutContainer}>
          <PrimaryButton
            label="Sign Out"
            onPress={() => onNavigate?.('landing')}
            variant="secondary"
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
  profileHeader: {
    flexDirection: 'row',
    gap: tokens.spacing.lg,
    alignItems: 'center',
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: tokens.radius.full,
    backgroundColor: tokens.color.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: tokens.color.white,
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.xs,
  },
  profileEmail: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
    marginVertical: tokens.spacing.lg,
  },
  statValue: {
    fontSize: tokens.typography.fontSize['2xl'],
    fontWeight: tokens.typography.fontWeight.black,
    color: tokens.color.purple,
    marginBottom: tokens.spacing.xs,
  },
  statLabel: {
    fontSize: tokens.typography.fontSize.xs,
    color: tokens.color.textSecondary,
    textTransform: 'uppercase',
    fontWeight: tokens.typography.fontWeight.bold,
  },
  section: {
    marginVertical: tokens.spacing.lg,
  },
  sectionTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.md,
    textTransform: 'uppercase',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: tokens.spacing.md,
  },
  entryCompetition: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.xs,
  },
  entryId: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
  },
  statusBadge: {
    fontSize: tokens.typography.fontSize.xs,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.green,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingVertical: tokens.spacing.xs,
    paddingHorizontal: tokens.spacing.sm,
    borderRadius: tokens.radius.sm,
  },
  entryDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  entryDate: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
  },
  entryScore: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.purple,
  },
  activityTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.md,
    textTransform: 'uppercase',
  },
  activityItem: {
    paddingVertical: tokens.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.grayBorder,
  },
  activityTime: {
    fontSize: tokens.typography.fontSize.xs,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.xs,
  },
  activityText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textPrimary,
    fontWeight: tokens.typography.fontWeight.semibold,
  },
  achievementRow: {
    justifyContent: 'space-between',
  },
  achievementCard: {
    alignItems: 'center',
    width: '31%',
    paddingVertical: tokens.spacing.md,
  },
  achievementIcon: {
    fontSize: 40,
    marginBottom: tokens.spacing.sm,
  },
  achievementTitle: {
    fontSize: tokens.typography.fontSize.xs,
    color: tokens.color.textSecondary,
    textAlign: 'center',
    fontWeight: tokens.typography.fontWeight.semibold,
  },
  signOutContainer: {
    marginVertical: tokens.spacing.xl,
  },
});
