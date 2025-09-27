import { useCallback } from 'react';
import type { FilterState } from '../component/types/filters';

export const useUrlParams = () => {
  const updateUrl = useCallback((filters: FilterState) => {
    const params = new URLSearchParams();
    
    if (filters.pricingOptions.length > 0) {
      params.set('pricing', filters.pricingOptions.join(','));
    }
    
    if (filters.keyword.trim()) {
      params.set('search', filters.keyword);
    }
    
    if (filters.sortBy !== 'name') {
      params.set('sort', filters.sortBy);
    }
    
    if (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 999) {
      params.set('priceMin', filters.priceRange[0].toString());
      params.set('priceMax', filters.priceRange[1].toString());
    }
    
    const newUrl = params.toString() ? `${window.location.pathname}?${params.toString()}` : window.location.pathname;
    window.history.replaceState({}, '', newUrl);
  }, []);
  
  const getFiltersFromUrl = useCallback((): Partial<FilterState> => {
    const params = new URLSearchParams(window.location.search);
    const filters: Partial<FilterState> = {};
    
    const pricing = params.get('pricing');
    if (pricing) {
      filters.pricingOptions = pricing.split(',');
    }
    
    const search = params.get('search');
    if (search) {
      filters.keyword = search;
    }
    
    const sort = params.get('sort');
    if (sort && ['name', 'priceHigh', 'priceLow'].includes(sort)) {
      filters.sortBy = sort as 'name' | 'priceHigh' | 'priceLow';
    }
    
    const priceMin = params.get('priceMin');
    const priceMax = params.get('priceMax');
    if (priceMin || priceMax) {
      filters.priceRange = [
        priceMin ? parseInt(priceMin) : 0,
        priceMax ? parseInt(priceMax) : 999
      ];
    }
    
    return filters;
  }, []);
  
  return { updateUrl, getFiltersFromUrl };
};