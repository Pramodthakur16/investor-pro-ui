import React from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import {
  Screen,
  ScreenHeader,
  BalanceCard,
  Row,
  Col,
  AppText,
  AppButton,
  CommissionTimelineRow,
  BreakdownCard,
  MonthlyAvgCard,
  MilestoneBar,
  SectionHeader,
  Divider,
} from '@components';
import { Colors, Spacing } from '@theme';
import { useCommissions } from '@hooks/useCommissions';
import { formatCurrency } from '@utils/formatCurrency';
import { useAppSelector } from '@store/hooks';

export const CommissionsScreen = () => {
  const { data, isLoading, isError } = useCommissions();
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);

  if (isLoading || !data) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.accent.gold} />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centerContainer}>
        <AppText color="negative">Failed to load commissions data</AppText>
      </View>
    );
  }

  return (
    <Screen safeArea={true} style={styles.container}>
      <ScreenHeader title="Commissions" showBack />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Balance Card Section */}
        <Col gap={Spacing.md} style={styles.balanceSection}>
          <BalanceCard
            label="Available Balance"
            amountInr={data.availableBalanceInr}
            amountUsd={data.availableBalanceUsdt}
          />
          <AppButton label="Withdraw to Bank" variant="secondary" />
          <AppButton label="Add to your Investor App" variant="ghost" />
        </Col>

        {/* Lifetime vs Withdrawn Row */}
        <Row justifyContent="space-between" style={styles.lifetimeRow}>
          <Col gap={4}>
            <AppText variant="caption" color="secondary">Total Earned (Lifetime)</AppText>
            <AppText variant="heading2" color="positive">
              {formatCurrency(data.totalEarnedLifetimeInr, data.totalEarnedLifetimeUsd, currencyMode, 2)}
            </AppText>
            <AppText variant="subheading" color="positive">
              {formatCurrency(data.totalEarnedLifetimeInr, data.totalEarnedLifetimeUsd, currencyMode === 'INR' ? 'USD' : 'INR', 2)}
            </AppText>
          </Col>
          <Col gap={4} alignItems="flex-end">
            <AppText variant="caption" color="secondary">Withdrawn</AppText>
            <AppText variant="heading2" color="primary">
              {formatCurrency(data.withdrawnInr, data.withdrawnUsd, currencyMode, 2)}
            </AppText>
            <AppText variant="subheading" color="secondary">
              {formatCurrency(data.withdrawnInr, data.withdrawnUsd, currencyMode === 'INR' ? 'USD' : 'INR', 2)}
            </AppText>
          </Col>
        </Row>

        <Divider horizontal style={styles.divider} />

        {/* Timeline */}
        <Col gap={Spacing.sm} style={styles.section}>
          <SectionHeader title="COMMISSION TIMELINE" />
          {data.timeline.map((entry, idx) => (
            <CommissionTimelineRow key={idx} entry={entry} />
          ))}
        </Col>

        {/* Breakdown */}
        <Col gap={Spacing.sm} style={styles.section}>
          <SectionHeader title="BREAKDOWN" />
          <BreakdownCard breakdown={data.breakdown} />
        </Col>

        {/* Monthly Average */}
        <Col gap={Spacing.sm} style={styles.section}>
          <SectionHeader title="MONTHLY AVERAGE" />
          <MonthlyAvgCard data={data.monthlyAverage} />
        </Col>

        {/* Target Milestones */}
        <Col gap={Spacing.sm} style={styles.section}>
          <SectionHeader title="TARGET MILESTONES" />
          <MilestoneBar data={data.milestones} />
        </Col>

        {/* CTA */}
        <AppButton
          label="View Full Commission History"
          leftIcon="document-text-outline"
          variant="secondary"
          style={styles.historyBtn}
        />

      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: Colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  balanceSection: {
    marginBottom: Spacing.lg,
  },
  lifetimeRow: {
    marginBottom: Spacing.sm,
  },
  divider: {
    marginVertical: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  historyBtn: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
});
