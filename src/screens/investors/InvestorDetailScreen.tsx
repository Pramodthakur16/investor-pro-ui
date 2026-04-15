import React from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useRoute } from '@react-navigation/native';
import {
  Screen,
  ScreenHeader,
  Col,
  Row,
  AppText,
  Badge,
  AppButton,
  Card,
  StatRow,
  StatBox,
  Divider,
  SectionHeader,
  InvestmentCard,
} from '@components';
import { Colors, Spacing } from '@theme';
import { useInvestorDetail } from '@hooks/useInvestors';
import { formatCurrency, formatDelta } from '@utils/formatCurrency';
import { formatJoinedDate } from '@utils/formatDate';
import { useAppSelector } from '@store/hooks';
import type { InvestorDetailRouteProp } from '@types_/navigation.types';

export const InvestorDetailScreen = () => {
  const route = useRoute<InvestorDetailRouteProp>();
  const { investorId } = route.params;
  const { data, isLoading, isError } = useInvestorDetail(investorId);
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);

  if (isError) {
    return (
      <View style={styles.centerContainer}>
        <AppText color="negative">Failed to load investor details</AppText>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.accent.gold} />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.centerContainer}>
        <AppText color="secondary">Investor details unavailable</AppText>
      </View>
    );
  }

  return (
    <Screen safeArea={true} style={styles.container}>
      <ScreenHeader title="Investors Detail" showBack />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header Profile */}
        <Row justifyContent="space-between" alignItems="flex-start" style={styles.profileHeader}>
          <Col gap={2}>
            <AppText variant="heading2" color="primary">{data.name}</AppText>
            <AppText variant="caption" color="secondary">{formatJoinedDate(data.joinedDate)}</AppText>
          </Col>
          {data.status === 'Active' ? (
            <Badge status="Verified" />
          ) : (
            <Badge status={data.status} />
          )}
        </Row>

        {/* Action Buttons */}
        <Row gap={Spacing.md} style={styles.actionRow}>
          <AppButton
            label="Call Investor"
            leftIcon="call-outline"
            variant="secondary"
            style={styles.flexBtn}
          />
          <AppButton
            label="Message"
            leftIcon="chatbubble-outline"
            variant="secondary"
            style={styles.flexBtn}
          />
        </Row>

        {/* Investment Summary */}
        <Card padding="lg" style={styles.summaryCard}>
          <StatRow>
            <StatBox
              label="TOTAL INVESTED"
              value={formatCurrency(data.invested, data.invested, currencyMode, 0)}
              style={styles.leftAlignBox}
            />
            <StatBox
              label="CURRENT VALUE"
              value={formatCurrency(data.currentValue, data.currentValue, currencyMode, 0)}
              style={styles.rightAlignBox}
            />
          </StatRow>
          
          <Divider horizontal style={styles.divider} />
          
          <Row justifyContent="space-between" alignItems="center">
            <AppText variant="caption" color="secondary">Total Returns</AppText>
            <Row gap={Spacing.xs} alignItems="center">
              <AppText
                variant="subheading"
                color={data.totalReturnsAmount >= 0 ? 'positive' : 'negative'}
              >
                ↗ {formatDelta(data.totalReturnsAmount, currencyMode).text} ({data.totalReturnsAmount >= 0 ? '+' : ''}{data.returnPercent}%)
              </AppText>
            </Row>
          </Row>
        </Card>

        {/* Wallet & Active */}
        <Row justifyContent="space-between" style={styles.walletRow}>
          <Col gap={4}>
            <AppText variant="caption" color="secondary">WALLET BALANCE</AppText>
            <AppText variant="bodyLarge" color="gold">{formatCurrency(data.walletBalanceUsdt * 83, data.walletBalanceUsdt, currencyMode, 2)} {currencyMode === 'INR' ? '' : 'USDT'}</AppText>
          </Col>
          <Col gap={4} alignItems="flex-end">
             <AppText variant="caption" color="secondary">ACTIVE INVESTMENTS</AppText>
             <AppText variant="bodyLarge" color="primary">{data.activeInvestments}</AppText>
          </Col>
        </Row>

        {/* Commission Card */}
        <Card padding="md" style={styles.commissionCard}>
          <AppText variant="subheading" color="gold" style={styles.commissionTitle}>
            Your Commission (This Investor)
          </AppText>
          
          <Row justifyContent="space-between" style={styles.commissionRow}>
            <StatBox
              label="Total Earned"
              value={formatCurrency(data.commission.totalEarned, data.commission.totalEarned, currencyMode, 2)}
              style={styles.leftAlignBox}
            />
            <StatBox
              label="One-Time Earned"
              value={formatCurrency(data.commission.oneTimeEarned, data.commission.oneTimeEarned, currencyMode, 2)}
              style={styles.leftAlignBox}
            />
          </Row>

          <Row justifyContent="space-between" style={styles.commissionRow}>
             <StatBox
              label="Recurring (Monthly)"
              value={formatCurrency(data.commission.recurringMonthly, data.commission.recurringMonthly, currencyMode, 2)}
              style={styles.leftAlignBox}
            />
            <StatBox
              label="Recurring Accrued"
              value={formatCurrency(data.commission.recurringAccrued, data.commission.recurringAccrued, currencyMode, 2)}
              style={styles.leftAlignBox}
            />
          </Row>

          {/* Projected */}
          <Card padding="md" elevated style={styles.projectedCard}>
             <AppText variant="labelSmall" color="secondary" style={styles.projectedTitle}>
              PROJECTED REMAINING COMMISSION
            </AppText>
            <Row justifyContent="space-between">
              <Col gap={4}>
                 <AppText variant="caption" color="secondary">Remaining Term</AppText>
                 <AppText variant="bodyLarge" color="primary">{data.commission.projectedTermMonths} months</AppText>
              </Col>
              <Col gap={4} alignItems="flex-end">
                 <AppText variant="caption" color="secondary">Projected Recurring</AppText>
                 <AppText variant="bodyLarge" color="gold">
                  {formatCurrency(data.commission.projectedRecurring, data.commission.projectedRecurring, currencyMode, 2)}
                 </AppText>
              </Col>
            </Row>
          </Card>
        </Card>

        {/* Investments List */}
        <View style={styles.investmentsSection}>
          <SectionHeader
            title="INVESTMENTS"
            actionLabel="View All"
            onActionPress={() => {}}
          />
          {data.investments.map((inv) => (
            <InvestmentCard key={inv.id} investment={inv} />
          ))}
        </View>

        {/* Download PDF Button */}
        <AppButton
          label="Download Portfolio Summary"
          leftIcon="document-text-outline"
          variant="secondary"
          style={styles.downloadBtn}
        />
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: Colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileHeader: {
    marginBottom: Spacing.md,
  },
  actionRow: {
    marginBottom: Spacing.lg,
  },
  flexBtn: {
    flex: 1,
  },
  summaryCard: {
    marginBottom: Spacing.md,
  },
  divider: {
    marginVertical: Spacing.md,
  },
  leftAlignBox: {
    alignItems: 'flex-start',
  },
  rightAlignBox: {
    alignItems: 'flex-end',
  },
  walletRow: {
    marginBottom: Spacing.lg,
  },
  commissionCard: {
    borderWidth: 1,
    borderColor: Colors.border.gold,
    marginBottom: Spacing.xl,
  },
  commissionTitle: {
    marginBottom: Spacing.md,
  },
  commissionRow: {
    marginBottom: Spacing.md,
  },
  projectedCard: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.background.primary, // Darker inside card
  },
  projectedTitle: {
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
  },
  investmentsSection: {
    marginBottom: Spacing.lg,
  },
  downloadBtn: {
    marginBottom: Spacing.lg,
  },
});
