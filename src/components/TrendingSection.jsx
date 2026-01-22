import React from 'react';
import ProductCard from './ProductCard';

const TrendingSection = () => {
  const products = [
    {
      id: 1,
      name: 'Sonic-X Wireless',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 120,
      features: ['Hybrid ANC', '40h Battery'],
      price: 349.00
    },
    {
      id: 2,
      name: 'Aura Gaming Pro',
      image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 95,
      features: ['7.1 Surround', 'Low Latency'],
      price: 299.00
    },
    {
      id: 3,
      name: 'Studio Reference M1',
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
      rating: 5.0,
      reviews: 42,
      features: ['Audiophile Grade', 'Open Back'],
      price: 450.00
    },
    {
      id: 4,
      name: 'Echo ANC Buds',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
      rating: 4.7,
      reviews: 210,
      features: ['Compact', 'Deep Bass', 'IPX5'],
      price: 589.00
    }
  ];

  return (
    <section className="bg-dark-bg py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">Trending Now</h2>
            <p className="text-gray-400">Our most popular gear this week.</p>
          </div>
          <button className="text-primary hover:text-blue-400 font-semibold flex items-center">
            View All
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;
