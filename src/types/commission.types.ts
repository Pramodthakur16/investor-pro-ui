export type CurrencyMode = 'INR' | 'USD';

export interface TimelineEntry {
  label: string;
  amountInr: number;
  amountUsd: number;
}

export interface CommissionBreakdown {
  oneTimeEarnedInr: number;
  oneTimeEarnedUsd: number;
  recurringAccruedInr: number;
  recurringAccruedUsd: number;
}

export interface MonthlyAverage {
  perMonthInr: number;
  perMonthUsd: number;
  oneTimePerMonthUsd: number;
  recurringPerMonthUsd: number;
  basedOnMonths: number;
}

export interface MilestoneMarker {
  label: string;
  valueInr: number;
}

export interface MilestoneData {
  currentAmountInr: number;
  targetAmountInr: number;
  progressPercent: number;
  markers: MilestoneMarker[];
  activeMarkerLabel: string;
}

export interface CommissionsData {
  availableBalanceInr: number;
  availableBalanceUsdt: number;
  totalEarnedLifetimeInr: number;
  totalEarnedLifetimeUsd: number;
  withdrawnInr: number;
  withdrawnUsd: number;
  timeline: TimelineEntry[];
  breakdown: CommissionBreakdown;
  monthlyAverage: MonthlyAverage;
  milestones: MilestoneData;
}
