import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';

interface RowProps extends ViewProps {
  gap?: number;
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
}

export const Row: React.FC<RowProps> = ({
  children,
  gap = 0,
  alignItems = 'center',
  justifyContent = 'flex-start',
  style,
  ...props
}) => {
  return (
    <View style={[styles.row, { gap, alignItems, justifyContent }, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
});
