import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-dark-card/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 3a7 7 0 00-7 7v5a2 2 0 002 2h2a2 2 0 002-2v-3a2 2 0 00-2-2H5v-2a5 5 0 0110 0v2h-2a2 2 0 00-2 2v3a2 2 0 002 2h2a2 2 0 002-2v-5a7 7 0 00-7-7z"/>
              </svg>
            </div>
            <span className="text-white text-xl font-bold">SonicAudio</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-300 hover:text-white transition font-medium">Home</Link>
            <Link to="/shop" className="text-gray-300 hover:text-white transition font-medium">Shop</Link>
            <Link to="/wireless" className="text-gray-300 hover:text-white transition font-medium">Wireless</Link>
            <Link to="/gaming" className="text-gray-300 hover:text-white transition font-medium">Gaming</Link>
            <Link to="/support" className="text-gray-300 hover:text-white transition font-medium">Support</Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="bg-dark-bg border border-gray-800 rounded-lg px-4 py-2 pl-10 text-gray-300 placeholder-gray-500 focus:outline-none focus:border-primary w-64"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <Link to="/cart" className="relative p-2 text-gray-300 hover:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">3</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
