import React from 'react';
import Navbar from '../components/Navbar';
import FilterSidebar from '../components/FilterSidebar';
import CatalogProductCard from '../components/CatalogProductCard';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';

const CatalogPage = () => {
  useScrollAnimation();
  const products = [
    {
      id: 1,
      name: 'MH40 Over-Ear Wireless',
      brand: 'MASTER & DYNAMIC',
      image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=400&h=400&fit=crop',
      rating: 4.9,
      description: 'Experience precision audio with custom 40mm Beryllium drivers and...',
      price: 449.00,
      badge: 'TOP RATED'
    },
    {
      id: 2,
      name: 'WH-1000XM5',
      brand: 'SONY',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop',
      rating: 4.8,
      description: 'Industry leading noise cancellation and crystal clear hands-free calling.',
      price: 399.00,
      badge: null
    },
    {
      id: 3,
      name: 'Momentum 4 Wireless',
      brand: 'SENNHEISER',
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
      rating: 4.7,
      description: 'Exceptional 60-hour battery life and customizable sound with EQ.',
      price: 349.95,
      badge: 'NEW ARRIVAL'
    },
    {
      id: 4,
      name: 'QuietComfort Ultra',
      brand: 'BOSE',
      image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop',
      rating: 4.6,
      description: 'World-class quiet, more comfortable than ever, and spatial audio.',
      price: 429.00,
      badge: null
    },
    {
      id: 5,
      name: 'ATH-M50xBT2',
      brand: 'AUDIO-TECHNICA',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
      rating: 4.6,
      description: 'The legendary studio sound in a wireless version with premium build...',
      price: 199.00,
      badge: null
    },
    {
      id: 6,
      name: 'Bathys Hi-Fi Wireless',
      brand: 'FOCAL',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      rating: 5.0,
      description: 'Pure Hi-Fi sound in a mobile format with integrated USB-DAC mode.',
      price: 799.00,
      badge: 'STAFF PICK'
    }
  ];

  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8 fade-in">
          <h1 className="text-white text-4xl font-bold mb-2">FILTERS</h1>
          <p className="text-gray-400">Refine your auditory experience</p>
        </div>
        
        <div className="flex items-center justify-between mb-8 fade-in">
          <div className="flex items-center space-x-2">
            <span className="text-gray-400">Showing 12 results for</span>
            <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">OVER-EAR</span>
            <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">ANC</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-gray-400">Sort by:</span>
            <select className="bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary">
              <option>Best Rated</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 scale-in">
          <div className="lg:col-span-1">
            <FilterSidebar />
          </div>
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map(product => (
                <CatalogProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="flex justify-center items-center space-x-2 mt-12 fade-in">
              <button className="p-2 rounded-lg bg-dark-card border border-dark-border text-gray-400 hover:border-primary hover:text-white hover:scale-110 transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button className="px-4 py-2 rounded-lg bg-primary text-white font-semibold hover:scale-110 transition-all duration-300">1</button>
              <button className="px-4 py-2 rounded-lg bg-dark-card border border-dark-border text-gray-400 hover:border-primary hover:text-white hover:scale-110 transition-all duration-300">2</button>
              <button className="px-4 py-2 rounded-lg bg-dark-card border border-dark-border text-gray-400 hover:border-primary hover:text-white hover:scale-110 transition-all duration-300">3</button>
              <span className="text-gray-400">...</span>
              <button className="p-2 rounded-lg bg-dark-card border border-dark-border text-gray-400 hover:border-primary hover:text-white hover:scale-110 transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CatalogPage;
