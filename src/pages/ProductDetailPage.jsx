import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProductDetailPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('black');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specifications');

  const images = [
    'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1599669454699-248893623440?w=800&h=800&fit=crop'
  ];

  const colors = [
    { name: 'black', hex: '#000000' },
    { name: 'silver', hex: '#C0C0C0' },
    { name: 'blue', hex: '#2563EB' }
  ];

  const specifications = [
    { label: 'Transducer Principle', value: 'Dynamic, Open-back' },
    { label: 'Frequency Response', value: '5 Hz - 41,000 Hz' },
    { label: 'Impedance', value: '300 Ohms' },
    { label: 'Sound Pressure Level (SPL)', value: '104 dB (1 Vrms)' },
    { label: 'Total Harmonic Distortion', value: '< 0.02% (1 kHz, 100 dB)' },
    { label: 'Weight', value: '260g (without cable)' },
    { label: 'Cable Length', value: '3m detachable cable' },
    { label: 'Connector', value: 'Gold-plated 6.35mm' }
  ];

  const boxItems = [
    { icon: '🎧', name: 'Aura-X Headphones' },
    { icon: '🔌', name: '3m Braided Cable' },
    { icon: '💼', name: 'Hard Carrying Case' },
    { icon: '🔧', name: '6.35mm Adapter' }
  ];

  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <nav className="text-gray-400 text-sm mb-8">
          <span>Home</span> &gt; <span>Headphones</span> &gt; <span className="text-white">Aura-X Flagship</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="flex gap-4">
            <div className="flex flex-col gap-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${selectedImage === idx ? 'border-primary' : 'border-dark-border'} hover:border-primary transition bg-dark-card`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 bg-black rounded-xl p-12 relative">
              <button className="absolute top-6 right-6 p-2 bg-dark-card rounded-lg hover:bg-primary transition">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <img src={images[selectedImage]} alt="Product" className="w-full h-auto" />
            </div>
          </div>

          <div>
            <span className="text-primary text-xs font-bold uppercase tracking-wider">REFERENCE GRADE</span>
            <h1 className="text-5xl font-bold text-white mt-3 mb-6">Aura-X Flagship Studio</h1>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-400 text-sm">124 Reviews</span>
            </div>

            <div className="bg-dark-card border-l-4 border-primary p-5 rounded-lg mb-8">
              <p className="text-gray-300 leading-relaxed"><span className="font-semibold text-white">Studio Sound:</span> Engineered for the purists. Our flagship drivers deliver linear response from 5Hz to 40kHz, ensuring every nuance of the recording is captured with surgical precision.</p>
            </div>

            <div className="mb-6">
              <h3 className="text-white font-semibold mb-3">SELECT COLOR</h3>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-10 h-10 rounded-full border-2 ${selectedColor === color.name ? 'border-primary ring-2 ring-primary ring-offset-2 ring-offset-dark-bg' : 'border-dark-border'}`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-white font-semibold mb-3">QUANTITY</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-dark-card border border-dark-border rounded-lg text-white hover:border-primary transition"
                >
                  -
                </button>
                <input
                  type="text"
                  value={quantity}
                  readOnly
                  className="w-16 h-10 bg-dark-card border border-dark-border rounded-lg text-white text-center"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 bg-dark-card border border-dark-border rounded-lg text-white hover:border-primary transition"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-end justify-between mb-8">
              <div className="text-primary text-5xl font-bold">$499.00</div>
              <span className="text-gray-500 text-lg line-through mb-2">$549.00</span>
            </div>

            <button className="w-full bg-primary hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 mb-4 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Add to Cart
            </button>

            <button className="w-full bg-dark-card border border-dark-border hover:border-primary text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2 mb-6 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Add to Wishlist
            </button>

            <div className="flex gap-6 mt-6 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                  <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                </svg>
                Free Shipping
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                2-Year Warranty
              </div>
            </div>
          </div>
        </div>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
          <div className="flex gap-8 border-b border-gray-800 mb-8">
            {['specifications', 'reviews', 'box'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 font-semibold capitalize transition ${
                  activeTab === tab 
                    ? 'text-white border-b-2 border-primary' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'box' ? "What's in the Box" : tab === 'reviews' ? 'Customer Reviews' : 'Specifications'}
              </button>
            ))}
          </div>

          {activeTab === 'specifications' && (
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-white font-bold text-xl mb-6">Technical Details</h3>
                <div className="space-y-4">
                  {specifications.map((spec, idx) => (
                    <div key={idx} className="flex justify-between py-3 border-b border-gray-800">
                      <span className="text-gray-400">{spec.label}</span>
                      <span className="text-white font-semibold text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl mb-6">Materials & Comfort</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  The Aura-X Flagship uses premium aircraft-grade aluminum for the yokes and micro-fiber velour for the ear cushions. The headband is crafted from sprung steel with a breathable mesh insert for extended listening sessions.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-dark-bg border border-gray-800 rounded-lg p-4">
                    <span className="text-gray-400 text-xs uppercase tracking-wider">WEIGHT</span>
                    <p className="text-white font-semibold mt-1">260g (without cable)</p>
                  </div>
                  <div className="bg-dark-bg border border-gray-800 rounded-lg p-4">
                    <span className="text-gray-400 text-xs uppercase tracking-wider">CONNECTOR</span>
                    <p className="text-white font-semibold mt-1">Gold-plated 6.35mm</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="text-center py-12">
              <p className="text-gray-400">Customer reviews coming soon...</p>
            </div>
          )}

          {activeTab === 'box' && (
            <div>
              <h3 className="text-white font-bold text-2xl mb-8">What's in the Box</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {boxItems.map((item, idx) => (
                  <div key={idx} className="bg-dark-bg border border-gray-800 rounded-xl p-8 text-center hover:border-primary transition">
                    <div className="text-primary text-5xl mb-4">
                      <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 3a7 7 0 00-7 7v5a2 2 0 002 2h2a2 2 0 002-2v-3a2 2 0 00-2-2H5v-2a5 5 0 0110 0v2h-2a2 2 0 00-2 2v3a2 2 0 002 2h2a2 2 0 002-2v-5a7 7 0 00-7-7z"/>
                      </svg>
                    </div>
                    <p className="text-white font-semibold">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
