import React, { useState } from 'react';

const FilterSidebar = () => {
  const [priceRange, setPriceRange] = useState([0, 800]);

  return (
    <aside className="bg-dark-card border border-dark-border rounded-xl p-6">
      <div className="mb-8">
        <h3 className="text-white font-semibold mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 3a7 7 0 00-7 7v5a2 2 0 002 2h2a2 2 0 002-2v-3a2 2 0 00-2-2H5v-2a5 5 0 0110 0v2h-2a2 2 0 00-2 2v3a2 2 0 002 2h2a2 2 0 002-2v-5a7 7 0 00-7-7z"/>
          </svg>
          CATEGORY
        </h3>
        <div className="space-y-3">
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">Over-ear</span>
          </label>
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">In-ear</span>
          </label>
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">On-ear</span>
          </label>
        </div>
      </div>

      <div className="mb-8 pb-8 border-b border-dark-border">
        <h3 className="text-white font-semibold mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
          </svg>
          CONNECTIVITY
        </h3>
        <div className="space-y-3">
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">Bluetooth 5.2</span>
          </label>
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">Wired (3.5mm)</span>
          </label>
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">Wired (XLR)</span>
          </label>
        </div>
      </div>

      <div className="mb-8 pb-8 border-b border-dark-border">
        <h3 className="text-white font-semibold mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
          </svg>
          FEATURES
        </h3>
        <div className="space-y-3">
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">Active Noise Cancelling</span>
          </label>
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">Water-resistant</span>
          </label>
          <label className="flex items-center text-gray-300 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded bg-dark-bg border-dark-border text-primary focus:ring-primary" />
            <span className="ml-3">Spatial Audio</span>
          </label>
        </div>
      </div>

      <div>
        <h3 className="text-white font-semibold mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
          </svg>
          PRICE RANGE
        </h3>
        <div className="px-2">
          <input type="range" min="0" max="800" value={priceRange[1]} onChange={(e) => setPriceRange([0, parseInt(e.target.value)])} className="w-full h-2 bg-dark-bg rounded-lg appearance-none cursor-pointer accent-primary" />
          <div className="flex justify-between mt-3 text-sm">
            <span className="text-primary font-semibold">${priceRange[0]}</span>
            <span className="text-primary font-semibold">${priceRange[1]}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
