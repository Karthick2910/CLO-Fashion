import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { FilterState } from '../../component/types/filters';

const initialState: FilterState = {
  pricingOptions: [],
  keyword: '',
  sortBy: 'name',
  priceRange: [0, 999],
  isPriceSliderActive: false,
  shouldTriggerFilter: false
  
};

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setPricingOptions: (state, action: PayloadAction<string[]>) => {
      state.pricingOptions = action.payload;
      state.isPriceSliderActive = action.payload.includes('Paid');
      state.shouldTriggerFilter = true; // Trigger filtering
    },
    setKeyword: (state, action: PayloadAction<string>) => {
      state.keyword = action.payload;
      state.shouldTriggerFilter = true; // Trigger filtering
    },
    setSortBy: (state, action: PayloadAction<'name' | 'priceHigh' | 'priceLow'>) => {
      state.sortBy = action.payload;
      state.shouldTriggerFilter = true; // Trigger filtering
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload;
      state.shouldTriggerFilter = true; // Trigger filtering when price range changes
    },
    resetFilters: (state) => {
      state.pricingOptions = [];
      state.keyword = '';
      state.sortBy = 'name';
      state.priceRange = [0, 999]; // Reset to full range
      state.isPriceSliderActive = false;
      state.shouldTriggerFilter = true; // Trigger filtering
    },
    setInitialPriceRange: (state, action: PayloadAction<[number, number]>) => {
      if (state.priceRange[0] === 0 && state.priceRange[1] === 999) {
        state.priceRange = action.payload;
      }
    },
    clearFilterTrigger: (state) => {
      state.shouldTriggerFilter = false;
    },
  },
});

export const { 
  setPricingOptions, 
  setKeyword, 
  setSortBy, 
  setPriceRange, 
  resetFilters,
  setInitialPriceRange,
  clearFilterTrigger
} = filterSlice.actions;

export default filterSlice.reducer;