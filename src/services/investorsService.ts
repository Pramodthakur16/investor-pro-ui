import type { Investor, InvestorDetail } from '@types_/investor.types';
import { mockInvestorsList, mockInvestorDetails } from './mockData';

const DELAY = 500;

export const investorsService = {
  fetchInvestors: async (): Promise<Investor[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockInvestorsList);
      }, DELAY);
    });
  },

  fetchInvestorDetails: async (id: string): Promise<InvestorDetail> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const data = mockInvestorDetails[id];
        if (data) {
          resolve(data);
          return;
        }

        const listEntry = mockInvestorsList.find((investor) => investor.id === id);
        if (!listEntry) {
          reject(new Error('Investor not found'));
          return;
        }

        // Fallback detail object keeps navigation working
        // even when dedicated mock detail payload is missing.
        resolve({
          ...listEntry,
          walletBalanceUsdt: 0,
          activeInvestments: 0,
          totalReturnsAmount: listEntry.currentValue - listEntry.invested,
          commission: {
            totalEarned: 0,
            oneTimeEarned: 0,
            recurringMonthly: 0,
            recurringAccrued: 0,
            projectedTermMonths: 0,
            projectedRecurring: 0,
          },
          investments: [],
        });
      }, DELAY);
    });
  },
};
