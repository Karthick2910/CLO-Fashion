import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { loadMoreStart, loadMoreSuccess, loadMoreError, applyFilters } from '../../store/slices/contentSlice';
import { fetchContentData } from '../../store/api/contentApi';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import ContentCard from './ContentCard';
import SkeletonCard from '../ui/SkeletonCard';

// Import your types
import type { ContentState } from '../../component/types/content';
import type { FilterState } from '../../component/types/filters';

const ContentGrid: React.FC = () => {
  const dispatch = useDispatch();
  
  // Use type assertion to fix the unknown type error
  const { displayedItems, loading, hasMore, page } = useSelector((state: RootState) => 
    (state as any).content as ContentState
  );
  
  const filters = useSelector((state: RootState) => 
    (state as any).filters as FilterState
  );

  const [isLoadingMore, setIsLoadingMore] = React.useState(false);
  const [apiCallCount, setApiCallCount] = React.useState(0);
  
  const isApiCallInProgress = React.useRef(false);

  // Apply filters whenever filter state changes
  React.useEffect(() => {
    console.log('🔍 Applying filters:', {
      pricingOptions: filters.pricingOptions,
      priceRange: filters.priceRange,
      isPriceSliderActive: filters.isPriceSliderActive,
      sortBy: filters.sortBy,
      keyword: filters.keyword
    });

    dispatch(applyFilters(filters));
  }, [dispatch, filters.pricingOptions, filters.priceRange, filters.sortBy, filters.keyword, filters.isPriceSliderActive]);

  console.log(`🔍 ContentGrid State:`, {
    items: displayedItems.length,
    loading,
    hasMore,
    page,
    isLoadingMore,
    apiCalls: apiCallCount
  });

  const loadMoreItems = React.useCallback(async () => {
    if (isApiCallInProgress.current || isLoadingMore || loading || !hasMore) {
      return;
    }
    
    console.log(`🚀 Loading more items - page ${page}`);
    isApiCallInProgress.current = true;
    setIsLoadingMore(true);
    setApiCallCount(prev => prev + 1);
    dispatch(loadMoreStart());
    
    try {
      const response = await fetchContentData(page, 8); // Load 8 items at a time
      console.log(`✅ Loaded ${response.items.length} items for page ${page}`);
      
      dispatch(loadMoreSuccess(response));
    } catch (error) {
      console.error('❌ Load more error:', error);
      dispatch(loadMoreError('Failed to load more items'));
    } finally {
      setIsLoadingMore(false);
      isApiCallInProgress.current = false;
    }
  }, [dispatch, isLoadingMore, loading, hasMore, page]);

  const shouldEnableScroll = hasMore && !loading && !isLoadingMore;
  useInfiniteScroll(loadMoreItems, shouldEnableScroll);

  return (
    <div>
      {/* Responsive Grid:
          - Default (≥1200px): 4 columns (grid-cols-4)
          - Below 1200px: 3 columns (xl:grid-cols-3) 
          - Below 768px: 2 columns (md:grid-cols-2)
          - Below 480px: 1 column (grid-cols-1)
      */}
      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-2 min-[768px]:grid-cols-2 min-[1200px]:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 transition-all duration-300 ease-in-out">
        {displayedItems.map((item, index) => (
          <div 
            key={`item-${item.id}-${index}`}
            className="animate-fadeIn"
            style={{
              animationDelay: `${(index % 8) * 50}ms`,
            }}
          >
            <ContentCard item={item} />
          </div>
        ))}
      </div>
      
      {/* Loading Skeletons with better spacing */}
      {(loading || isLoadingMore) && (
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-2 min-[768px]:grid-cols-2 min-[1200px]:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-4 animate-fadeIn">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={`skeleton-${Date.now()}-${index}`}
              className="animate-pulse opacity-50"
              style={{
                animationDelay: `${index * 150}ms`,
                animationDuration: '1.5s'
              }}
            >
              <SkeletonCard />
            </div>
          ))}
        </div>
      )}
      
      {(loading || isLoadingMore) && displayedItems.length > 0 && (
        <div className="text-center py-8 animate-fadeIn">
          <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 border-2 border-white border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-400 text-sm mb-2">Loading more items...</p>
          <p className="text-gray-500 text-xs">API call #{apiCallCount}</p>
        </div>
      )}
      
  
      
      {displayedItems.length === 0 && !loading && (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg mb-2">No items found</p>
          <p className="text-gray-500 text-sm">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default ContentGrid;