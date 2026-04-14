import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@theme';

interface DividerProps {
  horizontal?: boolean;
  style?: ViewStyle;
}

export const Divider: React.FC<DividerProps> = ({ horizontal = true, style }) => {
  return (
    <View
      style={[
        horizontal ? styles.horizontal : styles.vertical,
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  horizontal: {
    height: 1,
    width: '100%',
    backgroundColor: Colors.border.subtle,
  },
  vertical: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.border.subtle,
  },
});
