import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing, Typography, BorderRadius } from '@theme';
import { AppText } from '../ui';
import { Col, Row } from '../layout';
import { MilestoneData } from '@types_/commission.types';
import { formatINR } from '@utils/formatCurrency';
import Animated, { useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';

interface MilestoneBarProps {
  data: MilestoneData;
}

export const MilestoneBar: React.FC<MilestoneBarProps> = ({ data }) => {
  const { currentAmountInr, progressPercent, markers, activeMarkerLabel } = data;

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(`${progressPercent}%`, {
        duration: 1000,
        easing: Easing.out(Easing.exp),
      }),
    };
  });

  return (
    <Col style={styles.container} gap={Spacing.md}>
      <Row justifyContent="space-between" alignItems="center">
        <AppText variant="subheading" color="secondary">
          This Month's Commission
        </AppText>
        <AppText variant="heading2" color="gold">
          {formatINR(currentAmountInr)}
        </AppText>
      </Row>

      <View style={styles.trackContainer}>
        {/* Progress Track */}
        <View style={styles.track}>
          <Animated.View style={[styles.fill, animatedStyle]} />
        </View>

        {/* Info Rows */}
        <Row justifyContent="space-between" style={styles.infoRow}>
          <AppText variant="caption" color="secondary">₹0</AppText>
          <AppText variant="caption" color="secondary">
            {progressPercent}% • {formatINR(data.targetAmountInr - currentAmountInr)} to reach {activeMarkerLabel}
          </AppText>
          <AppText variant="caption" color="secondary">
            {markers[markers.length - 1].label}
          </AppText>
        </Row>

        {/* Markers */}
        <Row justifyContent="space-between" style={styles.markersRow}>
          {markers.map((marker, index) => {
            const isActive = marker.label === activeMarkerLabel;
            const isAchieved = currentAmountInr >= marker.valueInr;

            return (
              <View key={index} style={styles.markerContainer}>
                <View style={styles.dotContainer}>
                  {index > 0 && <View style={styles.connector} />}
                  <View
                    style={[
                      styles.dot,
                      (isActive || isAchieved) && styles.dotActive,
                    ]}
                  />
                  {index < markers.length - 1 && <View style={styles.connector} />}
                </View>
                <AppText
                  variant="caption"
                  color={isActive ? 'gold' : 'secondary'}
                  style={styles.markerText}
                >
                  {marker.label}
                </AppText>
              </View>
            );
          })}
        </Row>
      </View>
    </Col>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background.elevated,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
  },
  trackContainer: {
    marginTop: Spacing.xs,
  },
  track: {
    height: 6,
    backgroundColor: Colors.border.subtle,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.accent.gold,
    borderRadius: BorderRadius.full,
  },
  infoRow: {
    marginTop: Spacing.sm,
  },
  markersRow: {
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  markerContainer: {
    alignItems: 'center',
    width: 40,
  },
  dotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: Spacing.xs,
  },
  connector: {
    height: 1,
    flex: 1,
    backgroundColor: Colors.border.subtle,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border.subtle,
    borderWidth: 1,
    borderColor: Colors.background.elevated,
    zIndex: 1,
  },
  dotActive: {
    backgroundColor: Colors.accent.gold,
    shadowColor: Colors.accent.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 4,
  },
  markerText: {
    marginTop: 4,
    fontSize: 10,
  },
});
