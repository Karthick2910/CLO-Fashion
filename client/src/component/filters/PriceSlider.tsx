import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { setPriceRange } from '../../store/slices/filterSlice';
import { getPriceRange } from '../../utils/filterHelpers';

const PriceSlider: React.FC = () => {
  const dispatch = useDispatch();
  const { priceRange, isPriceSliderActive } = useSelector((state: RootState) => state.filters);
  const { items } = useSelector((state: RootState) => state.content);
  
  // Calculate dynamic price range from actual data
  const [minPrice, maxPrice] = React.useMemo(() => {
    if (items.length > 0) {
      return getPriceRange(items);
    }
    return [0, 999];
  }, [items]);

  // Update price range when items change
  useEffect(() => {
    if (items.length > 0) {
      const [newMin, newMax] = getPriceRange(items);
      // Only update if current range is the default range
      if (priceRange[0] === 0 && priceRange[1] === 999) {
        dispatch(setPriceRange([newMin, newMax]));
      }
    }
  }, [items, dispatch, priceRange]);

  const handleRangeChange = (index: number, value: number) => {
    const newRange: [number, number] = [...priceRange];
    newRange[index] = value;
    
    // Ensure min doesn't exceed max and vice versa
    if (index === 0 && value > priceRange[1]) {
      newRange[1] = value;
    } else if (index === 1 && value < priceRange[0]) {
      newRange[0] = value;
    }
    
    dispatch(setPriceRange(newRange));
  };

  const handleReset = () => {
    dispatch(setPriceRange([minPrice, maxPrice]));
  };

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium text-gray-700">Pricing slider</h3>
        <button
          onClick={handleReset}
          className="text-xs text-gray-500 hover:text-gray-700 uppercase tracking-wide"
        >
          RESET
        </button>
      </div>
      <div className={`space-y-4 ${!isPriceSliderActive ? 'opacity-50 pointer-events-none' : ''}`}>
        <div className="relative">
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            value={priceRange[0]}
            onChange={(e) => handleRangeChange(0, parseInt(e.target.value))}
            className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
            style={{ zIndex: 1 }}
          />
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            value={priceRange[1]}
            onChange={(e) => handleRangeChange(1, parseInt(e.target.value))}
            className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
            style={{ zIndex: 2 }}
          />
          <div className="relative h-2 bg-gray-200 rounded-lg">
            <div
              className="absolute h-full bg-blue-500 rounded-lg"
              style={{
                left: `${((priceRange[0] - minPrice) / (maxPrice - minPrice)) * 100}%`,
                width: `${((priceRange[1] - priceRange[0]) / (maxPrice - minPrice)) * 100}%`,
              }}
            />
          </div>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default PriceSlider;