import React, { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './store';
import type { RootState } from './store';
import { 
  setPricingOptions, 
  setKeyword, 
  setSortBy, 
  setPriceRange,
  setInitialPriceRange
} from './store/slices/filterSlice';
import { 
  setItems, 
  setFilteredItems, 
  setLoading, 
  setError 
} from './store/slices/contentSlice';
import { useDebounce } from './hooks/useDebounce';
import { useUrlParams } from './hooks/useUrlParams';
import { fetchContentData } from './store/api/contentApi';
import { filterItems, getPriceRange } from './utils/filterHelpers';
import Header from './component/layout/Header';
import SearchBar from './component/filters/SearchFilter';
import FilterControls from './component/layout/FilterControls';
import ContentGrid from './component/content/ContentGrid';

const AppContent: React.FC = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.filters);
  const { items, loading, error } = useSelector((state: RootState) => state.content);
  const { updateUrl, getFiltersFromUrl } = useUrlParams();
  
  const debouncedKeyword = useDebounce(filters.keyword, 300);

  // Initialize filters from URL on mount
  useEffect(() => {
    const urlFilters = getFiltersFromUrl();
    
    if (urlFilters.pricingOptions) {
      dispatch(setPricingOptions(urlFilters.pricingOptions));
    }
    if (urlFilters.keyword) {
      dispatch(setKeyword(urlFilters.keyword));
    }
    if (urlFilters.sortBy) {
      dispatch(setSortBy(urlFilters.sortBy));
    }
    if (urlFilters.priceRange) {
      dispatch(setPriceRange(urlFilters.priceRange));
    }
  }, [dispatch, getFiltersFromUrl]);

  // Load data from API
  useEffect(() => {
    const loadInitialData = async () => {
      dispatch(setLoading(true));
      try {
        const response = await fetchContentData(0, 20);
        dispatch(setItems(response.items));
      } catch (err) {
        dispatch(setError('Failed to load content'));
      }
    };
    
    loadInitialData();
  }, [dispatch]);

  // Update URL when filters change
  useEffect(() => {
    const filtersWithKeyword = { ...filters, keyword: debouncedKeyword };
    updateUrl(filtersWithKeyword);
  }, [filters.pricingOptions, debouncedKeyword, filters.sortBy, filters.priceRange, updateUrl]);

  // Apply filters whenever they change
  useEffect(() => {
    if (items.length > 0) {
      const filtered = filterItems(items, { ...filters, keyword: debouncedKeyword });
      dispatch(setFilteredItems(filtered));
    }
  }, [items, filters.pricingOptions, debouncedKeyword, filters.sortBy, filters.priceRange, filters.isPriceSliderActive, dispatch]);

  if (loading && items.length === 0) {
    return (
      <div className="fixed inset-0 bg-gray-900 z-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-gray-900 z-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4 text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <div className="container mx-auto px-3 sm:px-4 md:px-6">
        <Header />
        <SearchBar />
        <FilterControls />
        <ContentGrid />
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

export default App;