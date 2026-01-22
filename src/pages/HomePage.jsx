import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TrendingSection from '../components/TrendingSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';
import ChatWidget from '../components/ChatWidget';
import PromoModal from '../components/PromoModal';

const HomePage = () => {
  useScrollAnimation();
  const [showPromo, setShowPromo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPromo(true), 3000);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="fade-in"><Hero /></div>
      <div className="fade-in"><TrendingSection /></div>
      <div className="fade-in"><WhyChooseUs /></div>
      <Footer />
      <ChatWidget />
      <PromoModal isOpen={showPromo} onClose={() => setShowPromo(false)} />
    </div>
  );
};

export default HomePage;
