import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '../ui';
import { AppText } from '../ui';
import { Col, Row } from '../layout';
import { Colors, Spacing } from '@theme';
import { formatCurrency } from '@utils/formatCurrency';
import { useAppSelector } from '@store/hooks';
import { CommissionBreakdown } from '@types_/commission.types';

interface BreakdownCardProps {
  breakdown: CommissionBreakdown;
}

export const BreakdownCard: React.FC<BreakdownCardProps> = ({ breakdown }) => {
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);

  return (
    <Row justifyContent="space-between" gap={Spacing.md}>
      <Card style={styles.card} padding="md">
        <Col gap={Spacing.sm} alignItems="flex-start">
          <AppText variant="caption" color="secondary">
            One-Time Earned
          </AppText>
          <AppText variant="heading2" color="primary">
            {formatCurrency(breakdown.oneTimeEarnedInr, breakdown.oneTimeEarnedUsd, currencyMode, 0)}
          </AppText>
        </Col>
      </Card>

      <Card style={styles.card} padding="md">
        <Col gap={Spacing.sm} alignItems="flex-start">
          <AppText variant="caption" color="secondary">
            Recurring Accrued
          </AppText>
          <AppText variant="heading2" color="primary">
            {formatCurrency(breakdown.recurringAccruedInr, breakdown.recurringAccruedUsd, currencyMode, 2)}
          </AppText>
        </Col>
      </Card>
    </Row>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1, // To split evenly in a Row
  },
});
