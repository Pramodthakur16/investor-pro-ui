import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '../ui';
import { AppText } from '../ui';
import { Col, Row } from '../layout';
import { Colors, Spacing } from '@theme';
import { formatCurrency } from '@utils/formatCurrency';
import { useAppSelector } from '@store/hooks';
import { MonthlyAverage } from '@types_/commission.types';

interface MonthlyAvgCardProps {
  data: MonthlyAverage;
}

export const MonthlyAvgCard: React.FC<MonthlyAvgCardProps> = ({ data }) => {
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);

  return (
    <Card padding="lg">
      <Col gap={Spacing.md}>
        {/* Top Row */}
        <Row justifyContent="space-between" alignItems="flex-start">
          <Col gap={Spacing.xs}>
            <AppText variant="caption" color="secondary">
              Avg Commission / Month
            </AppText>
            <AppText variant="heading1" color="gold">
              {formatCurrency(data.perMonthInr, data.perMonthUsd, currencyMode, 2)}
            </AppText>
          </Col>
          <Col gap={Spacing.xs} alignItems="flex-end">
             <AppText variant="caption" color="secondary" style={styles.basedOn}>
              Based on
            </AppText>
             <AppText variant="bodyLarge" color="primary">
              {data.basedOnMonths} months
             </AppText>
          </Col>
        </Row>

        <View style={styles.divider} />

        {/* Bottom Row */}
        <Row justifyContent="space-between">
          <Col gap={Spacing.xs}>
             <AppText variant="caption" color="secondary">
              Avg One-Time / mo
            </AppText>
             <AppText variant="bodyLarge" color="primary">
              {formatCurrency(data.perMonthInr, data.oneTimePerMonthUsd, currencyMode, 2)}
             </AppText>
          </Col>
          <Col gap={Spacing.xs} alignItems="flex-end">
             <AppText variant="caption" color="secondary">
              Avg Recurring / mo
            </AppText>
             <AppText variant="bodyLarge" color="primary">
              {formatCurrency(data.perMonthInr, data.recurringPerMonthUsd, currencyMode, 2)}
             </AppText>
          </Col>
        </Row>
      </Col>
    </Card>
  );
};

const styles = StyleSheet.create({
  basedOn: {
    marginBottom: -4,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: Colors.border.subtle,
    marginVertical: Spacing.sm,
  },
});
