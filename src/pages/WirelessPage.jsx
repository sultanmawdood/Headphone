import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CatalogProductCard from '../components/CatalogProductCard';
import useScrollAnimation from '../hooks/useScrollAnimation';

const WirelessPage = () => {
  useScrollAnimation();
  const products = [
    { id: 1, name: 'AirPods Max Premium', brand: 'APPLE', price: 549.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop', description: 'Premium wireless over-ear headphones with spatial audio', badge: 'TOP RATED' },
    { id: 2, name: 'WH-1000XM5', brand: 'SONY', price: 398.00, rating: 4.9, image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop', description: 'Industry-leading noise cancellation', badge: 'NEW ARRIVAL' },
    { id: 3, name: 'QuietComfort Ultra', brand: 'BOSE', price: 429.00, rating: 4.7, image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop', description: 'Legendary comfort meets wireless freedom' },
    { id: 4, name: 'Momentum 4 Wireless', brand: 'SENNHEISER', price: 379.00, rating: 4.6, image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=400&h=400&fit=crop', description: 'Audiophile-grade wireless sound' }
  ];

  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12 fade-in">
          <h1 className="text-5xl font-bold text-white mb-4">Wireless Headphones</h1>
          <p className="text-gray-400 text-lg">Premium wireless audio without compromise. Experience freedom with studio-quality sound.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 scale-in">
          {products.map((product) => (
            <CatalogProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default WirelessPage;
