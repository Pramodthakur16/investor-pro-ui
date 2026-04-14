import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { AppText } from '../ui';
import { Colors, Spacing, BorderRadius } from '@theme';
import { Ionicons } from '@expo/vector-icons';

interface QuickActionButtonProps {
  label: string;
  subLabel?: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

export const QuickActionButton: React.FC<QuickActionButtonProps> = ({
  label,
  subLabel,
  icon,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.container}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={18} color={Colors.accent.gold} />
      </View>
      <AppText variant="label" style={styles.label}>
        {label}
      </AppText>
      {subLabel && (
        <AppText variant="caption" color="secondary" style={styles.subLabel}>
          {subLabel}
        </AppText>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.lg, // Make corners slightly softer
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    width: '31%', // Fits 3 in a row with gap
    aspectRatio: 1.1, // Adjusted slightly to give a better rectangle proportion instead of pure square
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.accent.goldMuted,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border.gold,
  },
  label: {
    textAlign: 'center',
    color: Colors.text.primary,
    fontSize: 13,
  },
  subLabel: {
    textAlign: 'center',
    fontSize: 10,
    marginTop: 2,
  },
});
