import type { ContentItem } from '../component/types/content';
import type { FilterState } from '../component/types/filters';

export const filterItems = (items: ContentItem[], filters: FilterState): ContentItem[] => {
  let filtered = [...items];

  // Filter by pricing options
  if (filters.pricingOptions.length > 0) {
    filtered = filtered.filter(item => filters.pricingOptions.includes(item.pricingOption));
  }

  // Filter by keyword
  if (filters.keyword.trim()) {
    const keyword = filters.keyword.toLowerCase();
    filtered = filtered.filter(item => 
      item.title.toLowerCase().includes(keyword) || 
      item.userName.toLowerCase().includes(keyword)
    );
  }

  // Filter by price range (only for paid items when slider is active)
  if (filters.isPriceSliderActive) {
    filtered = filtered.filter(item => {
      if (item.pricingOption === 'Paid' && item.price !== undefined) {
        return item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1];
      }
      // Include non-paid items when price slider is active
      return item.pricingOption !== 'Paid';
    });
  }

  // Sort items
  filtered.sort((a, b) => {
    switch (filters.sortBy) {
      case 'name':
        return a.title.localeCompare(b.title);
      case 'priceHigh':
        const priceA = a.price || 0;
        const priceB = b.price || 0;
        return priceB - priceA;
      case 'priceLow':
        const priceA2 = a.price || 0;
        const priceB2 = b.price || 0;
        return priceA2 - priceB2;
      default:
        return 0;
    }
  });

  return filtered;
};

// Helper to get price range from items
export const getPriceRange = (items: ContentItem[]): [number, number] => {
  const paidItems = items.filter(item => item.pricingOption === 'Paid' && item.price !== undefined);
  
  if (paidItems.length === 0) {
    return [0, 999];
  }
  
  const prices = paidItems.map(item => item.price!);
  const min = Math.floor(Math.min(...prices));
  const max = Math.ceil(Math.max(...prices));
  
  return [min, max];
};