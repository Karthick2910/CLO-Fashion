import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { setPricingOptions } from '../../store/slices/filterSlice';

const PricingFilter: React.FC = () => {
  const dispatch = useDispatch();
  const { pricingOptions } = useSelector((state: RootState) => state.filters);

  const handleOptionChange = (option: string) => {
    const newOptions = pricingOptions.includes(option)
      ? pricingOptions.filter(o => o !== option)
      : [...pricingOptions, option];
    dispatch(setPricingOptions(newOptions));
  };

  return (
    <div className="mb-6">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Pricing Option</h3>
      <div className="space-y-2">
        {['Paid', 'Free', 'View Only'].map(option => (
          <label key={option} className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={pricingOptions.includes(option)}
              onChange={() => handleOptionChange(option)}
              className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="text-sm text-gray-700">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default PricingFilter;