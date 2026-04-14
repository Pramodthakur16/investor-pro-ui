export type InvestorStatus = 'Active' | 'Dormant' | 'KYCPending';

export interface Investor {
  id: string;
  name: string;
  joinedDate: string;
  invested: number;
  currentValue: number;
  returnPercent: number;
  status: InvestorStatus;
}

export type InvestmentType = 'LUMPSUM' | 'SIP';

export interface Investment {
  id: string;
  name: string;
  type: InvestmentType;
  invested: number;
  currentValue: number;
  maturityMonths: number;
  monthlyAmount?: number; // SIP only
  totalIn?: number;       // SIP only
}

export interface CommissionDetail {
  totalEarned: number;
  oneTimeEarned: number;
  recurringMonthly: number;
  recurringAccrued: number;
  projectedTermMonths: number;
  projectedRecurring: number;
}

export interface InvestorDetail extends Investor {
  walletBalanceUsdt: number;
  activeInvestments: number;
  totalReturnsAmount: number;
  commission: CommissionDetail;
  investments: Investment[];
}
