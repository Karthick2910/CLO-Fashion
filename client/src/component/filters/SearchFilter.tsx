import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { setKeyword } from '../../store/slices/filterSlice';

const SearchBar: React.FC = () => {
  const dispatch = useDispatch();
  const { keyword } = useSelector((state: RootState) => state.filters);

  return (
    <div className="mb-6 sm:mb-8">
      <div className="relative">
        <input
          type="text"
          placeholder="Find the items you're looking for"
          value={keyword}
          onChange={(e) => dispatch(setKeyword(e.target.value))}
          className="w-full px-4 py-3 sm:px-6 sm:py-4 pr-10 sm:pr-12 bg-gray-800 text-white placeholder-gray-400 rounded-lg border border-gray-700 focus:outline-none focus:border-gray-600 text-sm sm:text-base"
        />
        <div className="absolute inset-y-0 right-0 pr-3 sm:pr-4 flex items-center">
          <svg className="h-4 w-4 sm:h-6 sm:w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;