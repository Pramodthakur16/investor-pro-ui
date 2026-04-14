import { useQuery } from '@tanstack/react-query';
import { investorsService } from '@services/investorsService';
import { QUERY_KEYS } from '@constants/queryKeys';

export function useInvestorsList() {
  return useQuery({
    queryKey: QUERY_KEYS.INVESTORS,
    queryFn: investorsService.fetchInvestors,
  });
}

export function useInvestorDetail(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.INVESTOR_DETAIL(id),
    queryFn: () => investorsService.fetchInvestorDetails(id),
    enabled: !!id,
  });
}
