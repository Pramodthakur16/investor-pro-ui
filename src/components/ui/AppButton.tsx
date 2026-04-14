import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { AppText } from './AppText';
import { Colors, Spacing, BorderRadius } from '@theme';
import { Ionicons } from '@expo/vector-icons';

interface AppButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
}

export const AppButton: React.FC<AppButtonProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  leftIcon,
  loading = false,
  style,
  disabled,
  ...props
}) => {
  const isPrimary = variant === 'primary';
  const isGhost = variant === 'ghost';

  const containerStyle = [
    styles.container,
    styles[`${size}Container`],
    isPrimary && styles.primaryContainer,
    variant === 'secondary' && styles.secondaryContainer,
    isGhost && styles.ghostContainer,
    (disabled || loading) && styles.disabled,
    style,
  ];

  const textColor = isPrimary
    ? Colors.text.inverse
    : isGhost
      ? Colors.text.gold
      : Colors.text.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={containerStyle}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon && (
            <Ionicons
              name={leftIcon}
              size={size === 'sm' ? 16 : 20}
              color={textColor}
              style={styles.icon}
            />
          )}
          <AppText
            variant="label"
            style={[{ color: textColor, fontWeight: isPrimary ? '600' : '500' }]}
          >
            {label}
          </AppText>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  smContainer: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.xs,
  },
  mdContainer: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.sm,
  },
  lgContainer: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
  },
  primaryContainer: {
    backgroundColor: Colors.accent.gold,
  },
  secondaryContainer: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.accent.gold,
  },
  ghostContainer: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: Spacing.sm,
  },
});
