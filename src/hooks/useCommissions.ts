import { useQuery } from '@tanstack/react-query';
import { commissionsService } from '@services/commissionsService';
import { QUERY_KEYS } from '@constants/queryKeys';

export function useCommissions() {
  return useQuery({
    queryKey: QUERY_KEYS.COMMISSIONS,
    queryFn: commissionsService.fetchCommissionsData,
  });
}
