import React from 'react';

const Header: React.FC = () => (
  <header className="flex items-center justify-between py-4 sm:py-6 mb-6 sm:mb-8">
    <h3 className="text-xl sm:text-2xl font-bold text-cyan-400">CONECT</h3>
    <div className="bg-purple-500 px-3 py-1 sm:px-4 sm:py-2 rounded text-white text-xs sm:text-sm font-medium">
      FEATURE
    </div>
  </header>
);

export default Header;