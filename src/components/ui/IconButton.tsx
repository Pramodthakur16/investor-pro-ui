import React from 'react';
import { TouchableOpacity, StyleSheet, TouchableOpacityProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, HitSlop } from '@theme';

interface IconButtonProps extends TouchableOpacityProps {
  icon: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  size = 24,
  color = Colors.text.primary,
  ...props
}) => {
  return (
    <TouchableOpacity hitSlop={HitSlop.large} activeOpacity={0.7} {...props}>
      <Ionicons name={icon} size={size} color={color} />
    </TouchableOpacity>
  );
};
