export const createUrlFromFilters = (filters: any): string => {
  const params = new URLSearchParams();
  
  Object.entries(filters).forEach(([key, value]) => {
    if (value && value !== '' && JSON.stringify(value) !== JSON.stringify([0, 999])) {
      if (Array.isArray(value)) {
        params.set(key, value.join(','));
      } else {
        params.set(key, String(value));
      }
    }
  });
  
  return params.toString();
};

export const parseFiltersFromUrl = (searchParams: string) => {
  const params = new URLSearchParams(searchParams);
  const filters: any = {};
  
  for (const [key, value] of params.entries()) {
    if (key === 'pricingOptions') {
      filters[key] = value.split(',');
    } else if (key === 'priceRange') {
      filters[key] = value.split(',').map(Number);
    } else {
      filters[key] = value;
    }
  }
  
  return filters;
};