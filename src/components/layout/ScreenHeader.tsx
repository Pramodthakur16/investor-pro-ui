import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing, Typography } from '@theme';
import { AppText } from '../ui';
import { Row } from './Row';
import { Ionicons } from '@expo/vector-icons';

interface ScreenHeaderProps {
  title: string;
  showBack?: boolean;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title, showBack = false }) => {
  const navigation = useNavigation();

  return (
    <Row style={styles.container} alignItems="center" gap={Spacing.sm}>
      {showBack && (
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.text.gold} />
        </TouchableOpacity>
      )}
      <AppText variant="heading2">{title}</AppText>
    </Row>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background.primary,
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background.elevated,
    borderRadius: 8,
  },
});
