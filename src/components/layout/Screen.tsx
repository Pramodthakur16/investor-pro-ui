import React from 'react';
import { View, ScrollView, StyleSheet, ViewProps, ScrollViewProps, SafeAreaView } from 'react-native';
import { Colors } from '@theme';

interface ScreenProps extends ViewProps {
  scrollable?: boolean;
  safeArea?: boolean;
  contentContainerStyle?: ScrollViewProps['contentContainerStyle'];
}

export const Screen: React.FC<ScreenProps> = ({
  children,
  scrollable = true,
  safeArea = true,
  style,
  contentContainerStyle,
  ...props
}) => {
  const Container = safeArea ? SafeAreaView : View;

  return (
    <Container style={[styles.container, style]} {...props}>
      {scrollable ? (
        <ScrollView
          contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, contentContainerStyle]}>{children}</View>
      )}
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
  },
});
