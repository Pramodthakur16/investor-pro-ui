import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '@theme';

interface CardProps extends ViewProps {
  elevated?: boolean;
  padding?: keyof typeof Spacing;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  elevated = false,
  padding = 'md',
  ...props
}) => {
  return (
    <View
      style={[
        styles.container,
        elevated && styles.elevated,
        { padding: Spacing[padding] },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
  },
  elevated: {
    backgroundColor: Colors.background.elevated,
    ...Shadows.card,
  },
});
