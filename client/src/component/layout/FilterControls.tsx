import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { setPricingOptions, setSortBy, setPriceRange, resetFilters } from '../../store/slices/filterSlice';

const FilterControls: React.FC = () => {
  const dispatch = useDispatch();
  const { pricingOptions, sortBy, priceRange, isPriceSliderActive } = useSelector((state: RootState) => state.filters);

  const handleOptionChange = (option: string) => {
    const newOptions = pricingOptions.includes(option)
      ? pricingOptions.filter(o => o !== option)
      : [...pricingOptions, option];
    dispatch(setPricingOptions(newOptions));
  };

  const handleRangeChange = (index: number, value: number) => {
    const newRange: [number, number] = [...priceRange];
    newRange[index] = value;

    if (index === 0 && value > priceRange[1]) {
      newRange[1] = value;
    } else if (index === 1 && value < priceRange[0]) {
      newRange[0] = value;
    }

    newRange[index] = Math.max(0, Math.min(999, newRange[index]));
    dispatch(setPriceRange(newRange));
  };

  const formatCurrency = (value: number) => {
    return `$${value}`;
  };

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      {/* Main Filter Box with Black Background */}
      <div className="bg-black rounded-lg border border-gray-800 p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
          {/* Left Side - Pricing Options and Price Range */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 flex-1">
            {/* Pricing Options */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <span className="text-gray-300 text-sm font-medium min-w-[100px]">Pricing Option</span>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {['Paid', 'Free', 'View Only'].map(option => (
                  <label key={option} className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={pricingOptions.includes(option)}
                        onChange={() => handleOptionChange(option)}
                        className="sr-only"
                      />
                      <div className={`
                        w-4 h-4 sm:w-5 sm:h-5 border-2 rounded transition-all duration-200
                        ${pricingOptions.includes(option)
                          ? 'bg-blue-500 border-blue-500'
                          : 'bg-gray-900 border-gray-600 group-hover:border-gray-400'
                        }
                      `}>
                        {pricingOptions.includes(option) && (
                          <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className={`
                      text-xs sm:text-sm font-medium transition-colors duration-200
                      ${pricingOptions.includes(option)
                        ? 'text-blue-400'
                        : 'text-gray-400 group-hover:text-gray-300'
                      }
                    `}>
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <span className="text-gray-300 text-sm font-medium min-w-[90px]">Price Range</span>
              <div className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 ${!isPriceSliderActive ? 'opacity-50 pointer-events-none' : ''}`}>
                <div className="relative w-full sm:w-48 lg:w-56 xl:w-64">
                  {/* Track background */}
                  <div className="absolute w-full h-1.5 bg-gray-800 rounded-full top-1/2 transform -translate-y-1/2"></div>

                  {/* Active range track */}
                  <div
                    className="absolute h-1.5 bg-blue-500 rounded-full top-1/2 transform -translate-y-1/2"
                    style={{
                      left: `${(priceRange[0] / 999) * 100}%`,
                      width: `${((priceRange[1] - priceRange[0]) / 999) * 100}%`,
                    }}
                  />

                  {/* Hidden inputs for thumbs */}
                  <input
                    type="range"
                    min="0"
                    max="999"
                    value={priceRange[0]}
                    onChange={(e) => handleRangeChange(0, parseInt(e.target.value))}
                    className="absolute w-full h-4 opacity-0 cursor-pointer z-10 top-1/2 transform -translate-y-1/2"
                  />
                  <input
                    type="range"
                    min="0"
                    max="999"
                    value={priceRange[1]}
                    onChange={(e) => handleRangeChange(1, parseInt(e.target.value))}
                    className="absolute w-full h-4 opacity-0 cursor-pointer z-20 top-1/2 transform -translate-y-1/2"
                  />

                  {/* Thumbs */}
                  <div
                    className="absolute w-3 h-3 sm:w-4 sm:h-4 bg-white border-2 border-blue-500 rounded-full shadow-lg 
                               transform -translate-y-1/2 top-1/2 z-30 cursor-pointer hover:scale-110 
                               transition-transform duration-150"
                    style={{ left: `${(priceRange[0] / 999) * 100}%` }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      const startX = e.clientX;
                      const startValue = priceRange[0];

                      const handleMouseMove = (moveEvent: MouseEvent) => {
                        const deltaX = moveEvent.clientX - startX;
                        const deltaValue = Math.round((deltaX / 200) * 999);
                        const newValue = Math.max(0, Math.min(999, startValue + deltaValue));
                        handleRangeChange(0, newValue);
                      };

                      const handleMouseUp = () => {
                        document.removeEventListener('mousemove', handleMouseMove);
                        document.removeEventListener('mouseup', handleMouseUp);
                      };

                      document.addEventListener('mousemove', handleMouseMove);
                      document.addEventListener('mouseup', handleMouseUp);
                    }}
                  />

                  <div
                    className="absolute w-3 h-3 sm:w-4 sm:h-4 bg-white border-2 border-blue-500 rounded-full shadow-lg 
                               transform -translate-y-1/2 top-1/2 z-30 cursor-pointer hover:scale-110 
                               transition-transform duration-150"
                    style={{ left: `${(priceRange[1] / 999) * 100}%` }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      const startX = e.clientX;
                      const startValue = priceRange[1];

                      const handleMouseMove = (moveEvent: MouseEvent) => {
                        const deltaX = moveEvent.clientX - startX;
                        const deltaValue = Math.round((deltaX / 200) * 999);
                        const newValue = Math.max(0, Math.min(999, startValue + deltaValue));
                        handleRangeChange(1, newValue);
                      };

                      const handleMouseUp = () => {
                        document.removeEventListener('mousemove', handleMouseMove);
                        document.removeEventListener('mouseup', handleMouseUp);
                      };

                      document.addEventListener('mousemove', handleMouseMove);
                      document.addEventListener('mouseup', handleMouseUp);
                    }}
                  />
                </div>

                {/* Current range display */}
                <div className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-1 min-w-[120px] text-center sm:text-left">
                  <span className="text-gray-300 text-xs sm:text-sm font-medium">
                    {formatCurrency(priceRange[0])} - {formatCurrency(priceRange[1])}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Reset Text */}
          <div className="flex justify-end">
            <span
              onClick={() => dispatch(resetFilters())}
              className="text-gray-400 text-xs sm:text-sm font-medium hover:text-white uppercase tracking-wide 
                         cursor-pointer transition-colors duration-200"
            >
              RESET
            </span>
          </div>
        </div>
      </div>

      {/* Sorting - Separate from the black box */}
      <div className="flex items-center justify-between sm:justify-end gap-4 mb-4 sm:mb-5">
        <span className="text-gray-300 text-sm font-medium sm:hidden">Sort</span>
        <span className="text-gray-300 text-sm font-medium hidden sm:block">Sort by</span>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value as 'name' | 'priceHigh' | 'priceLow'))}
            className="px-3 py-2 sm:px-4 sm:py-2 bg-gray-900 text-gray-300 border border-gray-700 rounded-lg 
                       focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 
                       appearance-none cursor-pointer pr-8 text-sm w-full sm:w-auto"
          >
            <option value="name">Relevance</option>
            <option value="priceHigh">Higher Price</option>
            <option value="priceLow">Lower Price</option>
          </select>
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;