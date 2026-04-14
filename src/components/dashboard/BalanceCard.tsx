import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '../ui';
import { AppText } from '../ui';
import { Col, Row } from '../layout';
import { Colors, Spacing } from '@theme';
import { useAppSelector } from '@store/hooks';
import { formatCurrency } from '@utils/formatCurrency';

interface BalanceCardProps {
  label: string;
  amountInr: number;
  amountUsd: number;
  leftSubLabel?: string;
  leftSubAmountInr?: number;
  leftSubAmountUsd?: number;
  rightSubLabel?: string;
  rightSubAmountInr?: number;
  rightSubAmountUsd?: number;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  label,
  amountInr,
  amountUsd,
  leftSubLabel,
  leftSubAmountInr,
  leftSubAmountUsd,
  rightSubLabel,
  rightSubAmountInr,
  rightSubAmountUsd,
}) => {
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);

  return (
    <Card padding="lg" style={styles.card}>
      <Col alignItems="center" gap={Spacing.xs}>
        <AppText variant="label" color="secondary">
          {label.toUpperCase()}
        </AppText>
        
        <AppText variant="displayLarge" color="gold">
          {formatCurrency(amountInr, amountUsd, currencyMode)}
        </AppText>
        
        <AppText variant="subheading" color="secondary">
          {formatCurrency(amountInr, amountUsd, currencyMode === 'INR' ? 'USD' : 'INR')}
        </AppText>
      </Col>

      {(leftSubLabel || rightSubLabel) && (
        <View style={styles.footerRow}>
          <Row justifyContent="space-between">
            {leftSubLabel && leftSubAmountInr !== undefined && leftSubAmountUsd !== undefined && (
              <Col gap={4}>
                <AppText variant="caption" color="secondary">
                  {leftSubLabel.toUpperCase()}
                </AppText>
                <AppText variant="bodyLarge" color="positive">
                  {formatCurrency(leftSubAmountInr, leftSubAmountUsd, currencyMode, 0)}
                </AppText>
                <AppText variant="caption" color="positive">
                  {formatCurrency(leftSubAmountInr, leftSubAmountUsd, currencyMode === 'INR' ? 'USD' : 'INR', 2)}
                </AppText>
              </Col>
            )}

            {rightSubLabel && rightSubAmountInr !== undefined && rightSubAmountUsd !== undefined && (
              <Col gap={4} alignItems="flex-end">
                <AppText variant="caption" color="secondary">
                  {rightSubLabel.toUpperCase()}
                </AppText>
                <AppText variant="bodyLarge" color="positive">
                  {formatCurrency(rightSubAmountInr, rightSubAmountUsd, currencyMode, 0)}
                </AppText>
                <AppText variant="caption" color="positive">
                  {formatCurrency(rightSubAmountInr, rightSubAmountUsd, currencyMode === 'INR' ? 'USD' : 'INR', 2)}
                </AppText>
              </Col>
            )}
          </Row>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: Colors.border.gold,
  },
  footerRow: {
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border.subtle,
  },
});
