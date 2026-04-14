import { MilestoneData } from './commission.types';

export interface CommissionBalance {
  totalInr: number;
  totalUsdt: number;
  oneTimeInr: number;
  oneTimeUsd: number;
  recurringInr: number;
  recurringUsd: number;
}

export interface LifetimeEarnings {
  totalInr: number;
  totalUsdt: number;
  yesterdayInr: number;
  yesterdayUsd: number;
  thisMonthInr: number;
  thisMonthUsd: number;
  lastMonthInr: number;
  lastMonthUsd: number;
}

export interface DashboardStats {
  investorsCount: number;
  totalAumInr: number;
  totalAumUsd: number;
  cumulativeReturnPercent: number;
}

export interface QuickAction {
  id: string;
  label: string;
  subLabel?: string;
  icon: string;
  route: string;
}

export interface DashboardData {
  commissionBalance: CommissionBalance;
  lifetimeEarnings: LifetimeEarnings;
  stats: DashboardStats;
  milestones: MilestoneData;
  quickActions: QuickAction[];
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatarUri?: string;
  email: string;
  phone: string;
}
