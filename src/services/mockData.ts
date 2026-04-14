import type { DashboardData } from '@types_/dashboard.types';
import type { Investor, InvestorDetail } from '@types_/investor.types';
import type { CommissionsData } from '@types_/commission.types';

export const mockDashboardData: DashboardData = {
  commissionBalance: {
    totalInr: 2450.0,
    totalUsdt: 5450,
    oneTimeInr: 129504,
    oneTimeUsd: 1500,
    recurringInr: 50616,
    recurringUsd: 650.8,
  },
  lifetimeEarnings: {
    totalInr: 4820.6,
    totalUsdt: 5450,
    yesterdayInr: 317010,
    yesterdayUsd: 8.42,
    thisMonthInr: 317010,
    thisMonthUsd: 380.4,
    lastMonthInr: 317010,
    lastMonthUsd: 310.2,
  },
  stats: {
    investorsCount: 12,
    totalAumInr: 48200,
    totalAumUsd: 48.2, // Assuming K
    cumulativeReturnPercent: 18,
  },
  milestones: {
    currentAmountInr: 27720,
    targetAmountInr: 200000,
    progressPercent: 14,
    markers: [
      { label: '₹2L', valueInr: 200000 },
      { label: '₹5L', valueInr: 500000 },
      { label: '₹20L', valueInr: 2000000 },
      { label: '₹50L', valueInr: 5000000 },
      { label: '₹1cr', valueInr: 10000000 },
    ],
    activeMarkerLabel: '₹20L',
  },
  quickActions: [
    { id: '1', label: 'Withdraw',     subLabel: 'Transfer to bank',      icon: 'arrow-down-circle', route: 'Withdraw' },
    { id: '2', label: 'Share',        subLabel: 'Invite new client',      icon: 'share-social',      route: 'Share' },
    { id: '3', label: 'Transactions', subLabel: 'View all Transactions',  icon: 'document-text',     route: 'Transactions' },
    { id: '4', label: 'Commissions',  subLabel: 'View breakdown',         icon: 'bar-chart',         route: 'EarningsTab' },
    { id: '5', label: 'Baskets',      subLabel: 'Browse all',             icon: 'briefcase',         route: 'Baskets' },
    { id: '6', label: 'Calculator',   subLabel: 'SIP & returns',          icon: 'calculator',        route: 'Calculator' },
  ],
};

export const mockInvestorsList: Investor[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    joinedDate: '2026-03-15T00:00:00Z',
    invested: 10000,
    currentValue: 11800,
    returnPercent: 18,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Amit Kumar',
    joinedDate: '2026-02-02T00:00:00Z',
    invested: 5000,
    currentValue: 5750,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '3',
    name: 'Neha Patel',
    joinedDate: '2026-01-20T00:00:00Z',
    invested: 8000,
    currentValue: 9520,
    returnPercent: 19,
    status: 'Dormant',
  },
  {
    id: '4',
    name: 'Vikram Gupta',
    joinedDate: '2025-12-10T00:00:00Z',
    invested: 2000,
    currentValue: 2000,
    returnPercent: 0,
    status: 'KYCPending',
  },
];

export const mockInvestorDetails: Record<string, InvestorDetail> = {
  '1': {
    ...mockInvestorsList[0],
    walletBalanceUsdt: 1250.0,
    activeInvestments: 2,
    totalReturnsAmount: 1800,
    commission: {
      totalEarned: 245.8,
      oneTimeEarned: 200.0,
      recurringMonthly: 15.27,
      recurringAccrued: 45.8,
      projectedTermMonths: 9,
      projectedRecurring: 137.43,
    },
    investments: [
      {
        id: 'inv1',
        name: 'Basket Alpha',
        type: 'LUMPSUM',
        invested: 7000,
        currentValue: 8260,
        maturityMonths: 9,
      },
      {
        id: 'inv2',
        name: 'Basket Alpha',
        type: 'SIP',
        invested: 500,
        currentValue: 500, // assuming total in is 500 as well
        maturityMonths: 11,
        monthlyAmount: 500,
        totalIn: 500,
      },
    ],
  },
};

export const mockCommissionsData: CommissionsData = {
  availableBalanceInr: 2450.0,
  availableBalanceUsdt: 5450,
  totalEarnedLifetimeInr: 3200.8,
  totalEarnedLifetimeUsd: 3200.8,
  withdrawnInr: 7500.0,
  withdrawnUsd: 750,
  timeline: [
    { label: 'Yesterday', amountInr: 0, amountUsd: 8.42 }, // Note: Using USD as primary delta in design for timeline? Check figma: "+$8.42"
    { label: 'This Month (Mar)', amountInr: 0, amountUsd: 380.4 },
    { label: 'Last Month (Feb)', amountInr: 0, amountUsd: 310.2 },
  ],
  breakdown: {
    oneTimeEarnedInr: 1800, // Using USD val from figma
    oneTimeEarnedUsd: 1800,
    recurringAccruedInr: 650.8,
    recurringAccruedUsd: 650.8,
  },
  monthlyAverage: {
    perMonthInr: 320.08,
    perMonthUsd: 320.08,
    oneTimePerMonthUsd: 180.0,
    recurringPerMonthUsd: 140.08,
    basedOnMonths: 10,
  },
  milestones: mockDashboardData.milestones,
};
