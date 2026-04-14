import React from 'react';
import { StyleSheet } from 'react-native';
import { Investment } from '@types_/investor.types';
import { AppText, Badge } from '../ui';
import { Row, Col } from '../layout';
import { Card } from '../ui';
import { Colors, Spacing } from '@theme';
import { formatCurrency } from '@utils/formatCurrency';
import { useAppSelector } from '@store/hooks';

interface InvestmentCardProps {
  investment: Investment;
}

export const InvestmentCard: React.FC<InvestmentCardProps> = ({ investment }) => {
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);

  return (
    <Card style={styles.card} padding="md">
      <Col gap={Spacing.md}>
        {/* Header */}
        <Row justifyContent="space-between" alignItems="flex-start">
          <Col gap={2}>
            <AppText variant="heading3" color="primary">
              {investment.name}
            </AppText>
            {investment.type === 'LUMPSUM' ? (
              <AppText variant="caption" color="secondary">
                Premium Gold Investment
              </AppText>
            ) : (
              <AppText variant="caption" color="secondary">
                Systematic Investment Plan
              </AppText>
            )}
          </Col>
          <Badge status={investment.type} />
        </Row>

        {/* Stats */}
        <Row justifyContent="space-between">
          <Col gap={4}>
            <AppText variant="caption" color="secondary">
              {investment.type === 'SIP' ? 'MONTHLY' : 'INVESTED'}
            </AppText>
            <AppText variant="bodyLarge" color="primary">
              {investment.type === 'SIP' 
                ? formatCurrency(investment.monthlyAmount || 0, investment.monthlyAmount || 0, currencyMode, 0)
                : formatCurrency(investment.invested, investment.invested, currencyMode, 0)
              }
            </AppText>
          </Col>

          <Col gap={4}>
            <AppText variant="caption" color="secondary">
              {investment.type === 'SIP' ? 'TOTAL IN' : 'CURRENT'}
            </AppText>
            <AppText variant="bodyLarge" color={investment.type === 'SIP' ? 'primary' : 'positive'}>
              {investment.type === 'SIP'
                ? formatCurrency(investment.totalIn || 0, investment.totalIn || 0, currencyMode, 0)
                : formatCurrency(investment.currentValue, investment.currentValue, currencyMode, 0)
              }
            </AppText>
          </Col>

          <Col gap={4} alignItems="flex-end">
            <AppText variant="caption" color="secondary">MATURITY</AppText>
            <AppText variant="bodyLarge" color="primary">
              {investment.maturityMonths} mo
            </AppText>
          </Col>
        </Row>
      </Col>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
});
