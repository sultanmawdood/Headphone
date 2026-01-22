import React from 'react';

const Hero = () => {
  return (
    <section className="bg-dark-bg py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-primary text-sm font-semibold mb-4 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 3a7 7 0 00-7 7v5a2 2 0 002 2h2a2 2 0 002-2v-3a2 2 0 00-2-2H5v-2a5 5 0 0110 0v2h-2a2 2 0 00-2 2v3a2 2 0 002 2h2a2 2 0 002-2v-5a7 7 0 00-7-7z"/>
              </svg>
              NEW ARRIVALS: SONIC-X SERIES
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Experience Sound in Its Purest Form
            </h1>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Master-tuned noise cancellation and lossless wireless audio for the ultimate auditory journey. Designed for professionals, built for everyone.
            </p>
            <div className="flex space-x-4">
              <button className="bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center transition">
                Shop Now
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="bg-transparent border-2 border-gray-600 hover:border-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-dark-card to-dark-bg rounded-2xl p-8 border border-dark-border">
              <img
                src="https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&h=600&fit=crop"
                alt="Premium Headphones"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
