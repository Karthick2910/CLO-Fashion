export interface FilterState {
  pricingOptions: string[];
  keyword: string;
  sortBy: 'name' | 'priceHigh' | 'priceLow';
  priceRange: [number, number];
  isPriceSliderActive: boolean;
  shouldTriggerFilter: boolean;
}

export type SortOption = 'name' | 'priceHigh' | 'priceLow';