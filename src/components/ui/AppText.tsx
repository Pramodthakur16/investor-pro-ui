import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { Colors, Typography, FontVariant } from '@theme';

interface AppTextProps extends TextProps {
  variant?: FontVariant;
  color?: keyof typeof Colors.text;
}

export const AppText: React.FC<AppTextProps> = ({
  style,
  variant = 'body',
  color = 'primary',
  children,
  ...props
}) => {
  return (
    <Text
      style={[Typography[variant], { color: Colors.text[color] }, style]}
      {...props}
    >
      {children}
    </Text>
  );
};
