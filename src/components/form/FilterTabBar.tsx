import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { AppText } from '../ui';
import { Row } from '../layout';
import { Colors, Spacing, BorderRadius } from '@theme';

export type FilterOption = 'All' | 'Active' | 'Dormant' | 'KYCPending';

interface FilterTabProps {
  label: string;
  value: FilterOption;
  count?: number;
  isActive: boolean;
  onPress: (value: FilterOption) => void;
}

const FilterTab: React.FC<FilterTabProps> = ({ label, value, count, isActive, onPress }) => (
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => onPress(value)}
    style={[styles.tab, isActive && styles.activeTab]}
  >
    <AppText
      variant="label"
      color={isActive ? 'gold' : 'secondary'}
    >
      {label} {count !== undefined ? `(${count})` : ''}
    </AppText>
  </TouchableOpacity>
);

interface FilterTabBarProps {
  activeFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  counts?: {
    Active?: number;
    Dormant?: number;
    KYCPending?: number;
  };
}

export const FilterTabBar: React.FC<FilterTabBarProps> = ({
  activeFilter,
  onFilterChange,
  counts,
}) => {
  return (
    <Row gap={Spacing.sm} style={styles.container}>
      <FilterTab
        label="All"
        value="All"
        isActive={activeFilter === 'All'}
        onPress={onFilterChange}
      />
      <FilterTab
        label="Active"
        value="Active"
        count={counts?.Active}
        isActive={activeFilter === 'Active'}
        onPress={onFilterChange}
      />
      <FilterTab
        label="Dormant"
        value="Dormant"
        count={counts?.Dormant}
        isActive={activeFilter === 'Dormant'}
        onPress={onFilterChange}
      />
    </Row>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
  },
  tab: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
    backgroundColor: 'transparent',
  },
  activeTab: {
    borderColor: Colors.accent.gold,
  },
});
