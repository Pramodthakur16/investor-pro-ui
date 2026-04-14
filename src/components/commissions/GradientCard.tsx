import React from 'react';
import { StyleSheet, ViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Spacing } from '@theme';

interface GradientCardProps extends ViewProps {
  padding?: keyof typeof Spacing;
  gradient?: readonly [string, string];
}

export const GradientCard: React.FC<GradientCardProps> = ({
  children,
  style,
  padding = 'md',
  gradient = Colors.gradient.dark,
  ...props
}) => {
  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.container,
        { padding: Spacing[padding] },
        style,
      ]}
      {...props}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border.gold, // Gradient cards usually have gold accents
  },
});
