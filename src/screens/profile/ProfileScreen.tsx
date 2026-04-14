import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen, ScreenHeader, AppText, Avatar, Col, Row, Card, AppButton } from '@components';
import { Colors, Spacing } from '@theme';
import { useAppSelector } from '@store/hooks';

export const ProfileScreen = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Screen safeArea={true} style={styles.container}>
      <ScreenHeader title="Profile" />
      
      <Col gap={Spacing.xl} style={styles.content}>
        
        {/* User Info */}
        <Col alignItems="center" gap={Spacing.md}>
          <Avatar size={80} initials={user?.name?.[0]} />
          <Col alignItems="center" gap={4}>
            <AppText variant="heading2">{user?.name}</AppText>
            <AppText variant="subheading" color="gold">{user?.username}</AppText>
            <AppText variant="caption" color="secondary">{user?.email}</AppText>
            <AppText variant="caption" color="secondary">{user?.phone}</AppText>
          </Col>
        </Col>

        {/* Settings Placeholder */}
        <Card padding="md">
          <Col gap={Spacing.md}>
            <AppText variant="heading3">Settings</AppText>
            <Row justifyContent="space-between" alignItems="center">
              <AppText variant="bodyLarge">Language</AppText>
              <AppText variant="bodyLarge" color="secondary">English</AppText>
            </Row>
            <Row justifyContent="space-between" alignItems="center">
              <AppText variant="bodyLarge">Theme</AppText>
              <AppText variant="bodyLarge" color="secondary">Dark</AppText>
            </Row>
          </Col>
        </Card>

        {/* Action */}
        <AppButton label="Log Out" variant="secondary" />
        
      </Col>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
  },
});
