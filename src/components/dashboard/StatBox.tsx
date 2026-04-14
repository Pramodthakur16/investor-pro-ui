import React from 'react';
import { StyleSheet, ViewProps } from 'react-native';
import { Colors, Spacing } from '@theme';
import { AppText } from '../ui';
import { Col } from '../layout';
import { formatDelta } from '@utils/formatCurrency';
import { useAppSelector } from '@store/hooks';

interface StatBoxProps extends ViewProps {
  label: string;
  value: string | number;
  delta?: number;
  isPercentage?: boolean;
  valueColor?: 'primary' | 'positive' | 'negative' | 'gold';
}

export const StatBox: React.FC<StatBoxProps> = ({
  label,
  value,
  delta,
  isPercentage = false,
  valueColor = 'primary',
  style,
  ...props
}) => {
  const currencyMode = useAppSelector((state) => state.auth.currencyMode);

  return (
    <Col gap={Spacing.xs} style={[styles.container, style]} {...props}>
      <AppText variant="caption" color="secondary" style={styles.label}>
        {label.toUpperCase()}
      </AppText>
      
      <AppText variant="subheading" color={valueColor}>
        {value}
      </AppText>

      {delta !== undefined && (
        <AppText
          variant="labelSmall"
          color={delta >= 0 ? 'positive' : 'negative'}
        >
          {isPercentage
            ? `${delta > 0 ? '+' : ''}${delta}%`
            : formatDelta(delta, currencyMode).text}
        </AppText>
      )}
    </Col>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  label: {
    letterSpacing: 0.5,
  },
});
