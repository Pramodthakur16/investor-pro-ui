import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { CompositeNavigationProp, RouteProp } from '@react-navigation/native';

// ─── Bottom Tab Params ───────────────────────────────────────────────────────
export type BottomTabParamList = {
  HomeTab: undefined;
  InvestorsTab: undefined;
  EarningsTab: undefined;
  ProfileTab: undefined;
};

// ─── Stack Param Lists ───────────────────────────────────────────────────────
export type HomeStackParamList = {
  Home: undefined;
};

export type InvestorsStackParamList = {
  InvestorsList: undefined;
  InvestorDetail: { investorId: string };
};

export type EarningsStackParamList = {
  Commissions: undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
};

// ─── Composite Navigation Props ──────────────────────────────────────────────
export type HomeScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList, 'Home'>,
  BottomTabNavigationProp<BottomTabParamList>
>;

export type InvestorsListNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<InvestorsStackParamList, 'InvestorsList'>,
  BottomTabNavigationProp<BottomTabParamList>
>;

export type InvestorDetailNavigationProp = NativeStackNavigationProp<
  InvestorsStackParamList,
  'InvestorDetail'
>;

export type InvestorDetailRouteProp = RouteProp<
  InvestorsStackParamList,
  'InvestorDetail'
>;
