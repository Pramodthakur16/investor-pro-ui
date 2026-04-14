import type { CommissionsData } from '@types_/commission.types';
import { mockCommissionsData } from './mockData';

const DELAY = 500;

export const commissionsService = {
  fetchCommissionsData: async (): Promise<CommissionsData> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCommissionsData);
      }, DELAY);
    });
  },
};
