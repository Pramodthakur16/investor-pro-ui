import React from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Screen,
  Row,
  Col,
  AppText,
  Avatar,
  BalanceCard,
  Card,
  StatRow,
  StatBox,
  MilestoneBar,
  QuickActionButton,
} from '@components';
import { Colors, Spacing } from '@theme';
import { useDashboard } from '@hooks/useDashboard';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { toggleCurrencyMode } from '@store/slices/authSlice';
import { formatCurrency } from '@utils/formatCurrency';
import { useNavigation } from '@react-navigation/native';
import type { HomeScreenNavigationProp } from '@types_/navigation.types';

export const HomeScreen = () => {
  const { data, isLoading, isError } = useDashboard();
  const dispatch = useAppDispatch();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const user = useAppSelector((state) => state.auth.user);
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
        <AppText color="negative">Failed to load dashboard data</AppText>
      </View>
    );
  }

  const handleQuickAction = (route: string) => {
    if (route === 'EarningsTab') {
      navigation.navigate('EarningsTab');
    }
    // Other quick actions not spec'd for navigation yet
  };

  return (
    <Screen style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Header */}
      <Row justifyContent="space-between" alignItems="center" style={styles.header}>
        <Row gap={Spacing.md}>
          <Avatar initials={user?.name?.[0]} />
          <Col>
            <AppText variant="subheading" color="primary">Hi, {user?.name}</AppText>
            <AppText variant="caption" color="gold">{user?.username}</AppText>
          </Col>
        </Row>
        
        <Row gap={Spacing.md}>
          <TouchableOpacity onPress={() => dispatch(toggleCurrencyMode())} style={styles.currencyToggle}>
            <AppText variant="caption" color="gold">{currencyMode} ▾</AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color={Colors.accent.gold} />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </Row>
      </Row>

      {/* Main Content */}
      <Col gap={Spacing.lg}>
        
        {/* Commission Balance */}
        <BalanceCard
          label="Commission Balance"
          amountInr={data.commissionBalance.totalInr}
          amountUsd={data.commissionBalance.totalUsdt}
          leftSubLabel="One Time"
          leftSubAmountInr={data.commissionBalance.oneTimeInr}
          leftSubAmountUsd={data.commissionBalance.oneTimeUsd}
          rightSubLabel="Recurring"
          rightSubAmountInr={data.commissionBalance.recurringInr}
          rightSubAmountUsd={data.commissionBalance.recurringUsd}
        />

        {/* Lifetime Earnings */}
        <Card padding="lg" style={styles.lifetimeCard}>
          <Col alignItems="center" gap={Spacing.xs} style={styles.lifetimeHeader}>
            <AppText variant="label" color="secondary">LIFETIME EARNINGS</AppText>
            <AppText variant="displayMedium" color="gold">
              {formatCurrency(data.lifetimeEarnings.totalInr, data.lifetimeEarnings.totalUsdt, currencyMode)}
            </AppText>
            <AppText variant="subheading" color="secondary">
              {formatCurrency(data.lifetimeEarnings.totalInr, data.lifetimeEarnings.totalUsdt, currencyMode === 'INR' ? 'USD' : 'INR')}
            </AppText>
          </Col>

          <StatRow style={styles.timelineStats}>
            <StatBox
              label="Yesterday"
              value={formatCurrency(data.lifetimeEarnings.yesterdayInr, data.lifetimeEarnings.yesterdayInr, currencyMode, 0)}
              delta={currencyMode === 'INR' ? data.lifetimeEarnings.yesterdayUsd * 83 : data.lifetimeEarnings.yesterdayUsd} // Mock conversion for dummy data
            />
            <StatBox
              label="This Month"
              value={formatCurrency(data.lifetimeEarnings.thisMonthInr, data.lifetimeEarnings.thisMonthInr, currencyMode, 0)}
              delta={currencyMode === 'INR' ? data.lifetimeEarnings.thisMonthUsd * 83 : data.lifetimeEarnings.thisMonthUsd}
            />
            <StatBox
              label="Last Month"
              value={formatCurrency(data.lifetimeEarnings.lastMonthInr, data.lifetimeEarnings.lastMonthInr, currencyMode, 0)}
              delta={currencyMode === 'INR' ? data.lifetimeEarnings.lastMonthUsd * 83 : data.lifetimeEarnings.lastMonthUsd}
            />
          </StatRow>
        </Card>

        {/* Highlight Stats Row */}
        <Row gap={Spacing.md} justifyContent="space-between">
          <Card padding="md" style={styles.flexCard}>
            <StatBox label="Investors" value={data.stats.investorsCount} />
          </Card>
          <Card padding="md" style={styles.flexCard}>
            <StatBox
              label="Total AUM"
              value={formatCurrency(data.stats.totalAumInr, data.stats.totalAumUsd, currencyMode, 1).replace('.0', '') + (currencyMode === 'INR' ? 'K' : 'K')} 
            />
          </Card>
          <Card padding="md" style={styles.flexCard}>
            <StatBox
              label="Cum. Return"
              value={`+${data.stats.cumulativeReturnPercent}%`}
              valueColor="positive"
            />
          </Card>
        </Row>

        {/* Targets */}
        <Col gap={Spacing.sm}>
          <AppText variant="caption" color="secondary" style={styles.sectionHeader}>TARGET MILESTONES</AppText>
          <MilestoneBar data={data.milestones} />
        </Col>

        {/* Quick Actions */}
        <Col gap={Spacing.sm}>
          <AppText variant="caption" color="secondary" style={styles.sectionHeader}>QUICK ACTIONS</AppText>
          <View style={styles.quickActionsGrid}>
            {data.quickActions.map((action) => (
              <QuickActionButton
                key={action.id}
                label={action.label}
                icon={action.icon as React.ComponentProps<typeof Ionicons>['name']}
                onPress={() => handleQuickAction(action.route)}
                subLabel={action.subLabel}
              />
            ))}
          </View>
        </Col>

      </Col>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl, // Extra space for tabs
  },
  centerContainer: {
    flex: 1,
    backgroundColor: Colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: Spacing.lg,
  },
  currencyToggle: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border.gold,
    backgroundColor: Colors.accent.goldMuted,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background.card,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.text.negative,
  },
  lifetimeCard: {
    paddingHorizontal: Spacing.sm,
  },
  lifetimeHeader: {
    marginBottom: Spacing.lg,
  },
  timelineStats: {
    borderTopWidth: 1,
    borderTopColor: Colors.border.subtle,
    paddingTop: Spacing.md,
  },
  flexCard: {
    flex: 1,
    alignItems: 'center',
  },
  greenText: {
    color: Colors.text.positive, // Override for stats
  },
  sectionHeader: {
    letterSpacing: 0.5,
    marginLeft: Spacing.xs,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
});
