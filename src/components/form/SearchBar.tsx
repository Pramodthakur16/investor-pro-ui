import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography } from '@theme';

interface SearchBarProps extends TextInputProps {
  onClear?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ style, value, onClear, ...props }) => {
  return (
    <View style={[styles.container, style]}>
      <Ionicons name="search" size={20} color={Colors.text.tertiary} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholderTextColor={Colors.text.tertiary}
        value={value}
        {...props}
      />
      {!!value && onClear && (
        <Ionicons
          name="close-circle"
          size={20}
          color={Colors.text.tertiary}
          onPress={onClear}
          style={styles.clearIcon}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.input,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
  },
  icon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    color: Colors.text.primary,
    ...Typography.bodyLarge,
  },
  clearIcon: {
    marginLeft: Spacing.sm,
  },
});
