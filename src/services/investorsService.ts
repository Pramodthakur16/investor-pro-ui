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
        } else {
          reject(new Error('Investor not found'));
        }
      }, DELAY);
    });
  },
};
