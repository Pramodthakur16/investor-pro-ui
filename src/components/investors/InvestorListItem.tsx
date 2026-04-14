import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Investor } from '@types_/investor.types';
import { AppText, Badge } from '../ui';
import { Row, Col } from '../layout';
import { Card } from '../ui';
import { Colors, Spacing, BorderRadius } from '@theme';
import { formatJoinedDate } from '@utils/formatDate';
import { formatCurrency } from '@utils/formatCurrency';
import { formatPercent } from '@utils/formatPercent';
import { useAppSelector } from '@store/hooks';
import type { InvestorsListNavigationProp } from '@types_/navigation.types';

interface InvestorListItemProps {
  investor: Investor;
}

export const InvestorListItem: React.FC<InvestorListItemProps> = ({ investor }) => {
  const navigation = useNavigation<InvestorsListNavigationProp>();
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate('InvestorDetail', { investorId: investor.id })}
    >
      <Card style={styles.card} padding="md">
        <Col gap={Spacing.md}>
          {/* Header Row */}
          <Row justifyContent="space-between" alignItems="flex-start">
            <Col gap={2}>
              <AppText variant="heading3" color="primary">
                {investor.name}
              </AppText>
              <AppText variant="caption" color="secondary">
                {formatJoinedDate(investor.joinedDate)}
              </AppText>
            </Col>
            <Badge status={investor.status} />
          </Row>

          {/* Stats Row */}
          <Row justifyContent="space-between">
            <Col gap={4}>
              <AppText variant="caption" color="secondary">Invested</AppText>
              <AppText variant="bodyLarge" color="primary">
                {formatCurrency(investor.invested, investor.invested, currencyMode, 0)}
              </AppText>
            </Col>

            <Col gap={4}>
              <AppText variant="caption" color="secondary">Current</AppText>
              <AppText variant="bodyLarge" color="positive">
                {formatCurrency(investor.currentValue, investor.currentValue, currencyMode, 0)}
              </AppText>
            </Col>

            <Col gap={4} alignItems="flex-end">
              <AppText variant="caption" color="secondary">Return</AppText>
              <AppText
                variant="bodyLarge"
                color={investor.returnPercent >= 0 ? 'positive' : 'negative'}
              >
                {formatPercent(investor.returnPercent)}
              </AppText>
            </Col>
          </Row>
        </Col>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
});
