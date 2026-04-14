import React, { useMemo } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import {
  Screen,
  ScreenHeader,
  SearchBar,
  FilterTabBar,
  InvestorListItem,
  AppText,
  Col,
} from '@components';
import { Colors, Spacing } from '@theme';
import { useInvestorsList } from '@hooks/useInvestors';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { setSearchQuery, setActiveFilter } from '@store/slices/investorsSlice';
import { FilterOption } from '@components/molecules/FilterTabBar';

export const InvestorsScreen = () => {
  const { data: investors, isLoading, isError } = useInvestorsList();
  const dispatch = useAppDispatch();
  
  const searchQuery = useAppSelector((state) => state.investors.searchQuery);
  const activeFilter = useAppSelector((state) => state.investors.activeFilter);

  // Compute filtered list
  const filteredInvestors = useMemo(() => {
    if (!investors) return [];

    let result = investors;

    // Filter by tab
    if (activeFilter !== 'All') {
      result = result.filter((inv) => inv.status === activeFilter);
    }

    // Filter by search
    if (searchQuery.trim() !== '') {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (inv) =>
          inv.name.toLowerCase().includes(lowerQuery) ||
          inv.status.toLowerCase().includes(lowerQuery)
      );
    }

    return result;
  }, [investors, activeFilter, searchQuery]);

  // Compute counts for tabs
  const counts = useMemo(() => {
    if (!investors) return { Active: 0, Dormant: 0, KYCPending: 0 };
    return {
      Active: investors.filter((i) => i.status === 'Active').length,
      Dormant: investors.filter((i) => i.status === 'Dormant').length,
      KYCPending: investors.filter((i) => i.status === 'KYCPending').length,
    };
  }, [investors]);

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.accent.gold} />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centerContainer}>
        <AppText color="negative">Failed to load investors</AppText>
      </View>
    );
  }

  return (
    <Screen style={styles.container} scrollable={false}>
      <ScreenHeader title="My Investors" />
      
      <Col gap={Spacing.md} style={styles.headerContent}>
        <SearchBar
          placeholder="Search Transactions"
          value={searchQuery}
          onChangeText={(text) => dispatch(setSearchQuery(text))}
          onClear={() => dispatch(setSearchQuery(''))}
        />

        <FilterTabBar
          activeFilter={activeFilter as FilterOption}
          onFilterChange={(filter) => dispatch(setActiveFilter(filter))}
          counts={counts}
        />
      </Col>

      <FlatList
        data={filteredInvestors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <InvestorListItem investor={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <AppText color="secondary">No investors found.</AppText>
          </View>
        }
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  listContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: Colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
});

