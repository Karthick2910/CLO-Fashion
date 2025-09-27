import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { setSortBy } from '../../store/slices/filterSlice';

const SortFilter: React.FC = () => {
  const dispatch = useDispatch();
  const { sortBy } = useSelector((state: RootState) => state.filters);

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSortBy(e.target.value as 'name' | 'priceHigh' | 'priceLow'));
  };

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">Sort by</label>
      <select
        value={sortBy}
        onChange={handleSortChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
      >
        <option value="name">Relevance</option>
        <option value="priceHigh">Higher Price</option>
        <option value="priceLow">Lower Price</option>
      </select>
    </div>
  );
};

export default SortFilter;