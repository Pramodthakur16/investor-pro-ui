import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { Colors, Spacing, BorderRadius } from '@theme';

type BadgeStatus =
  | 'Active'
  | 'Dormant'
  | 'KYCPending'
  | 'Verified'
  | 'LUMPSUM'
  | 'SIP';

interface BadgeProps {
  status: BadgeStatus;
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ status, style }) => {
  let bgColor: string = Colors.badge.activeBg;
  let textColor: string = Colors.badge.activeText;
  let label: string = status;

  switch (status) {
    case 'Active':
      bgColor = Colors.badge.activeBg;
      textColor = Colors.badge.activeText;
      break;
    case 'Dormant':
      bgColor = Colors.badge.dormantBg;
      textColor = Colors.badge.dormantText;
      break;
    case 'KYCPending':
      bgColor = Colors.badge.kycBg;
      textColor = Colors.badge.kycText;
      label = 'KYC Pending';
      break;
    case 'Verified':
      bgColor = Colors.badge.verifiedBg;
      textColor = Colors.badge.verifiedText;
      label = 'KYC Verified';
      break;
    case 'LUMPSUM':
      bgColor = Colors.badge.lumpsumBg;
      textColor = Colors.badge.lumpsumText;
      break;
    case 'SIP':
      bgColor = Colors.badge.sipBg;
      textColor = Colors.badge.sipText;
      break;
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }, style]}>
      <AppText variant="caption" style={[{ color: textColor, fontWeight: '600' }]}>
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
});
