import React from 'react';
import { useDispatch } from 'react-redux';
import { resetFilters } from '../../store/slices/filterSlice';
import PricingFilter from '../filters/PricingFilter';
import PriceSlider from '../filters/PriceSlider';
import SortFilter from '../filters/SortFilter';

const FilterPanel: React.FC = () => {
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <div className="">
      <div className="">
        <h2 className="">Filters</h2>
        <button
          onClick={handleReset}
          className="text-sm text-gray-500 hover:text-gray-700 uppercase tracking-wide"
        >
          Reset
        </button>
      </div>
      <PricingFilter />
      <PriceSlider />
      <SortFilter />
    </div>
  );
};

export default FilterPanel;