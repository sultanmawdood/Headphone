import React from 'react';

const CatalogProductCard = ({ product }) => {
  return (
    <div className="bg-dark-card border border-gray-800 rounded-xl overflow-hidden hover:border-primary transition group">
      <div className="relative bg-black p-6">
        {product.badge && (
          <span className={`absolute top-4 left-4 px-3 py-1 rounded text-xs font-bold text-white z-10 ${
            product.badge === 'TOP RATED' ? 'bg-primary' : 
            product.badge === 'NEW ARRIVAL' ? 'bg-red-600' : 'bg-purple-600'
          }`}>
            {product.badge}
          </span>
        )}
        <button className="absolute top-4 right-4 p-2 rounded-full bg-dark-card/80 hover:bg-primary transition z-10">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        <img src={product.image} alt={product.name} className="w-full h-64 object-contain group-hover:scale-105 transition" />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-primary text-xs font-bold uppercase tracking-wide">{product.brand}</span>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-white text-sm font-semibold">{product.rating}</span>
          </div>
        </div>
        <h3 className="text-white font-semibold text-lg mb-2">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-white text-2xl font-bold">${product.price.toFixed(2)}</span>
          <button className="bg-primary hover:bg-blue-700 text-white p-3 rounded-lg transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CatalogProductCard;
