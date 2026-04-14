import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { Row, Col } from '../layout';
import { Colors, Spacing } from '@theme';

interface StatRowProps extends ViewProps {
  children: React.ReactNode;
}

export const StatRow: React.FC<StatRowProps> = ({ children, style, ...props }) => {
  return (
    <Row alignItems="flex-start" justifyContent="space-between" style={[styles.container, style]} {...props}>
      {React.Children.map(children, (child, index) => (
        <React.Fragment key={index}>
          <View style={styles.childContainer}>{child}</View>
          {index < React.Children.count(children) - 1 && (
            <View style={styles.divider} />
          )}
        </React.Fragment>
      ))}
    </Row>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: Spacing.xs,
  },
  childContainer: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: '80%',
    backgroundColor: Colors.border.subtle,
    marginHorizontal: Spacing.sm,
  },
});
