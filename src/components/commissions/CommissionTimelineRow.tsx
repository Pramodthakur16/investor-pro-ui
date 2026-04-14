import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TimelineEntry } from '@types_/commission.types';
import { Colors, Spacing } from '@theme';
import { AppText } from '../ui';
import { Row } from '../layout';
import { formatDelta } from '@utils/formatCurrency';
import { useAppSelector } from '@store/hooks';

interface CommissionTimelineRowProps {
  entry: TimelineEntry;
}

export const CommissionTimelineRow: React.FC<CommissionTimelineRowProps> = ({ entry }) => {
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);
  
  // Decide which amount to use based on mode
  const amount = currencyMode === 'INR' ? entry.amountInr : entry.amountUsd;

  return (
    <Row justifyContent="space-between" alignItems="center" style={styles.container}>
      <AppText variant="bodyLarge" color="secondary">
        {entry.label}
      </AppText>
      
      <AppText
        variant="bodyLarge"
        color={amount >= 0 ? 'positive' : 'negative'}
      >
        {formatDelta(amount, currencyMode).text}
      </AppText>
    </Row>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.subtle,
  },
});
