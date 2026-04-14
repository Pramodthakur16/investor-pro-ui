import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';

interface ColProps extends ViewProps {
  gap?: number;
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
}

export const Col: React.FC<ColProps> = ({
  children,
  gap = 0,
  alignItems = 'stretch',
  justifyContent = 'flex-start',
  style,
  ...props
}) => {
  return (
    <View style={[styles.col, { gap, alignItems, justifyContent }, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  col: {
    flexDirection: 'column',
  },
});
