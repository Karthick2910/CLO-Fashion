import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ContentItem, ContentState } from '../../component/types/content';

const initialState: ContentState = {
  items: [],
  filteredItems: [],
  displayedItems: [],
  loading: true,
  error: null,
  hasMore: true,
  page: 0,
};

interface LoadMorePayload {
  items: ContentItem[];
  hasMore: boolean;
  total: number;
}

// Add filtering utility function at the top
const filterAndSortItems = (items: ContentItem[], filters: any): ContentItem[] => {
  let filteredItems = [...items];

  // Filter by pricing options
  if (filters.pricingOptions.length > 0) {
    filteredItems = filteredItems.filter(item => 
      filters.pricingOptions.includes(item.pricingOption)
    );
  }

  // Filter by price range (only for Paid items when price slider is active)
  if (filters.isPriceSliderActive && filters.pricingOptions.includes('Paid')) {
    filteredItems = filteredItems.filter(item => {
      // Only apply price filter to Paid items
      if (item.pricingOption === 'Paid' && item.price !== undefined) {
        return item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1];
      }
      // Keep non-paid items if they're selected in pricing options
      return filters.pricingOptions.includes(item.pricingOption);
    });
  }

  // Filter by keyword
  if (filters.keyword && filters.keyword.trim()) {
    const keyword = filters.keyword.toLowerCase().trim();
    filteredItems = filteredItems.filter(item =>
      item.title.toLowerCase().includes(keyword) ||
      item.userName.toLowerCase().includes(keyword)
    );
  }

  // Sort items
  switch (filters.sortBy) {
    case 'priceHigh':
      filteredItems.sort((a, b) => {
        const priceA = a.price || 0;
        const priceB = b.price || 0;
        return priceB - priceA;
      });
      break;
    case 'priceLow':
      filteredItems.sort((a, b) => {
        const priceA = a.price || 0;
        const priceB = b.price || 0;
        return priceA - priceB;
      });
      break;
    case 'name':
    default:
      filteredItems.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  return filteredItems;
};

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    setItems: (state, action: PayloadAction<ContentItem[]>) => {
      state.items = action.payload;
      state.filteredItems = action.payload;
      state.displayedItems = action.payload;
      state.loading = false;
      state.error = null;
      state.page = 1;
    },
    setFilteredItems: (state, action: PayloadAction<ContentItem[]>) => {
      state.filteredItems = action.payload;
      state.displayedItems = action.payload;
    },
    // Add new action to apply filters
    applyFilters: (state, action: PayloadAction<any>) => {
      const filtered = filterAndSortItems(state.items, action.payload);
      state.filteredItems = filtered;
      state.displayedItems = filtered;
    },
    loadMoreStart: (state) => {
      state.loading = true;
    },
    loadMoreSuccess: (state, action: PayloadAction<LoadMorePayload>) => {
      const newItems = action.payload.items;
      
      // Create a Set of existing item IDs to prevent duplicates
      const existingIds = new Set(state.items.map(item => item.id));
      
      // Filter out any items that already exist
      const uniqueNewItems = newItems.filter(item => !existingIds.has(item.id));
      
      if (uniqueNewItems.length > 0) {
        state.items = [...state.items, ...uniqueNewItems];
        state.displayedItems = [...state.displayedItems, ...uniqueNewItems];
      }
      
      state.hasMore = action.payload.hasMore;
      state.page += 1;
      state.loading = false;
    },
    loadMoreError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { 
  setItems, 
  setFilteredItems,
  applyFilters, // Export the new action
  loadMoreStart,
  loadMoreSuccess,
  loadMoreError,
  setLoading, 
  setError
} = contentSlice.actions;
export default contentSlice.reducer;