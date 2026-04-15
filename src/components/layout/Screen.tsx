import React from 'react';
import { View, ScrollView, StyleSheet, ViewProps, ScrollViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
  return (
    safeArea ? (
      <SafeAreaView style={[styles.container, style]} edges={['top']} {...props}>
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
      </SafeAreaView>
    ) : (
      <View style={[styles.container, style]} {...props}>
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
      </View>
    )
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
