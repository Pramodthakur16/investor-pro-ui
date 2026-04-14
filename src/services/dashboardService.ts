import type { DashboardData } from '@types_/dashboard.types';
import { mockDashboardData } from './mockData';

const DELAY = 500;

export const dashboardService = {
  fetchDashboardData: async (): Promise<DashboardData> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockDashboardData);
      }, DELAY);
    });
  },
};
