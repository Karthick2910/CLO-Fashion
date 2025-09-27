export const PRICING_OPTIONS = ['Paid', 'Free', 'View Only'] as const;
export const SORT_OPTIONS = {
  name: 'Relevance',
  priceHigh: 'Higher Price',
  priceLow: 'Lower Price',
} as const;

export const ITEMS_PER_PAGE = 20;
export const DEBOUNCE_DELAY = 300;
export const PRICE_RANGE = { min: 0, max: 999 };

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
};

// API pricing option mapping
export const PRICING_OPTION_MAP: Record<number, 'Paid' | 'Free' | 'View Only'> = {
  0: 'Paid',
  1: 'Free', 
  2: 'View Only'
};