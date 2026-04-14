export const QUERY_KEYS = {
  DASHBOARD: ['dashboard'] as const,
  INVESTORS: ['investors'] as const,
  INVESTOR_DETAIL: (id: string) => ['investors', id] as const,
  COMMISSIONS: ['commissions'] as const,
} as const;
