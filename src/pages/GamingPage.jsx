import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CatalogProductCard from '../components/CatalogProductCard';
import useScrollAnimation from '../hooks/useScrollAnimation';

const GamingPage = () => {
  useScrollAnimation();
  const products = [
    { id: 1, name: 'Arctis Nova Pro', brand: 'STEELSERIES', price: 349.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop', description: 'Pro-grade gaming audio with active noise cancellation', badge: 'TOP RATED' },
    { id: 2, name: 'BlackShark V2 Pro', brand: 'RAZER', price: 179.00, rating: 4.7, image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=400&h=400&fit=crop', description: 'Esports-ready wireless gaming headset', badge: 'NEW ARRIVAL' },
    { id: 3, name: 'Cloud Alpha Wireless', brand: 'HYPERX', price: 199.00, rating: 4.6, image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop', description: '300-hour battery life for marathon gaming' },
    { id: 4, name: 'Virtuoso RGB Wireless', brand: 'CORSAIR', price: 209.00, rating: 4.5, image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop', description: 'Premium gaming audio with RGB lighting' }
  ];

  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12 fade-in">
          <h1 className="text-5xl font-bold text-white mb-4">Gaming Headphones</h1>
          <p className="text-gray-400 text-lg">Dominate the competition with precision audio. Hear every footstep, every reload.</p>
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

export default GamingPage;
