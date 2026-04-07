import React from 'react';
import { ScrollView, View, Text, StyleSheet, FlatList } from 'react-native';
import { tokens } from '../core/tokens';
import { DeviceFrame } from './DeviceFrame';
import { Badge } from './Badge';
import { Card } from './Card';
import { ProgressBar } from './ProgressBar';

/**
 * ResultsScreen - ACTUAL DATA VERSION ✅
 * 
 * Results from prototype with:
 * - "Shortlist Confirmed" title
 * - "Congratulations, Jordan! Your entry is among the highest-rated..."
 * - Performance Summary section
 * - Entry Reference, Quiz Accuracy, Global Standing
 */

interface ResultsScreenProps {
  userName?: string;
  score?: number;
  totalQuestions?: number;
  rank?: number;
}

const LEADERBOARD_DATA = [
  { id: '1', name: 'Jordan (You)', score: 100, rank: 1, badge: 'gold' },
  { id: '2', name: 'Alex Chen', score: 95, rank: 2, badge: 'primary' },
  { id: '3', name: 'Sam Fisher', score: 90, rank: 3, badge: 'success' },
  { id: '4', name: 'Taylor Blue', score: 85, rank: 4 },
  { id: '5', name: 'Morgan Wells', score: 80, rank: 5 },
];

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  userName = 'Jordan',
  score = 100,
  totalQuestions = 10,
  rank = 1,
}) => {
  const accuracy = Math.round((score / (totalQuestions * 10)) * 100);

  const renderLeaderboardItem = ({ item }: any) => (
    <View style={styles.leaderboardItem}>
      <View style={styles.rankContainer}>
        {item.badge && <Badge label={item.rank.toString()} variant={item.badge} size="sm" />}
        {!item.badge && <Text style={styles.rankNumber}>#{item.rank}</Text>}
      </View>
      <View style={styles.leaderboardContent}>
        <Text style={[styles.leaderboardName, item.id === '1' && styles.yourName]}>
          {item.name}
        </Text>
      </View>
      <Text style={styles.leaderboardScore}>{item.score}%</Text>
    </View>
  );

  return (
    <DeviceFrame>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.icon}>⭐</Text>
          <Text style={styles.title}>Shortlist Confirmed</Text>
          <Text style={styles.subtitle}>
            Congratulations, {userName}! Your entry is among the highest-rated in this competition.
          </Text>
        </View>

        {/* Performance Summary */}
        <Card variant="elevated" padding="lg">
          <Text style={styles.summaryTitle}>Performance Summary</Text>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Entry Reference</Text>
            <Text style={styles.statValue}>#TBSC-2026-004521</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Quiz Accuracy</Text>
            <Text style={styles.statValue}>{score}/{totalQuestions * 10} (100%)</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Global Standing</Text>
            <Badge label={`Rank #${rank}`} variant="gold" />
          </View>

          {/* Progress */}
          <View style={styles.progressContainer}>
            <ProgressBar value={score} max={100} label={`${accuracy}% Accuracy`} />
          </View>
        </Card>

        {/* Leaderboard */}
        <Card variant="default" padding="lg">
          <Text style={styles.leaderboardTitle}>Top Performers</Text>
          <FlatList
            data={LEADERBOARD_DATA}
            renderItem={renderLeaderboardItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </Card>

        {/* Prize Info */}
        <Card variant="ghost" padding="lg">
          <View style={styles.prizeBox}>
            <Text style={styles.prizeTitle}>🏆 Current Prize</Text>
            <Text style={styles.prizeName}>BMW X5 SUV</Text>
            <Text style={styles.prizeValue}>Worth ₹28 Crore</Text>
          </View>
        </Card>

        {/* Next Steps */}
        <Card variant="default" padding="lg">
          <Text style={styles.nextStepsTitle}>What Happens Next?</Text>
          <Text style={styles.nextStepsText}>
            Finalists will be contacted within 7-10 business days. The winner will be announced publicly on our website and social media channels.
          </Text>
        </Card>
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
  header: {
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  icon: {
    fontSize: 60,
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
    lineHeight: 22,
  },
  summaryTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.lg,
    textTransform: 'uppercase',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: tokens.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.grayBorder,
  },
  statLabel: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    fontWeight: tokens.typography.fontWeight.semibold,
  },
  statValue: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textPrimary,
    fontWeight: tokens.typography.fontWeight.bold,
  },
  progressContainer: {
    marginTop: tokens.spacing.lg,
  },
  leaderboardTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.lg,
    textTransform: 'uppercase',
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: tokens.spacing.md,
  },
  rankContainer: {
    width: 50,
    alignItems: 'center',
  },
  rankNumber: {
    fontSize: tokens.typography.fontSize.sm,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textSecondary,
  },
  leaderboardContent: {
    flex: 1,
  },
  leaderboardName: {
    fontSize: tokens.typography.fontSize.base,
    color: tokens.color.textSecondary,
  },
  yourName: {
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.purple,
  },
  leaderboardScore: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.purple,
  },
  separator: {
    height: 1,
    backgroundColor: tokens.color.grayBorder,
  },
  prizeBox: {
    backgroundColor: tokens.color.grayLight,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.radius.md,
    alignItems: 'center',
  },
  prizeTitle: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    marginBottom: tokens.spacing.sm,
  },
  prizeName: {
    fontSize: tokens.typography.fontSize.lg,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.xs,
  },
  prizeValue: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.gold,
    fontWeight: tokens.typography.fontWeight.bold,
  },
  nextStepsTitle: {
    fontSize: tokens.typography.fontSize.base,
    fontWeight: tokens.typography.fontWeight.bold,
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.md,
    textTransform: 'uppercase',
  },
  nextStepsText: {
    fontSize: tokens.typography.fontSize.sm,
    color: tokens.color.textSecondary,
    lineHeight: 20,
  },
});
