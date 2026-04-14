import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { AppText } from '../ui';
import { Row } from '../layout';
import { Colors, Spacing } from '@theme';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, actionLabel, onActionPress }) => {
  return (
    <Row justifyContent="space-between" alignItems="center" style={styles.container}>
      <AppText variant="label" color="secondary" style={styles.title}>
        {title.toUpperCase()}
      </AppText>
      
      {actionLabel && onActionPress && (
        <TouchableOpacity activeOpacity={0.7} onPress={onActionPress}>
          <AppText variant="label" color="gold">
            {actionLabel}
          </AppText>
        </TouchableOpacity>
      )}
    </Row>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  title: {
    letterSpacing: 0.5,
  },
});
