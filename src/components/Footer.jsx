import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark-card border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-dark-bg border border-dark-border rounded-xl p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-white text-2xl font-bold mb-2">Join the Sonic Society</h3>
              <p className="text-gray-400">Get early access to drops, exclusive discounts, and professional audio tips.</p>
            </div>
            <div className="flex space-x-2">
              <input type="email" placeholder="Enter your email" className="bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-gray-300 focus:outline-none focus:border-primary w-64" />
              <button className="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 3a7 7 0 00-7 7v5a2 2 0 002 2h2a2 2 0 002-2v-3a2 2 0 00-2-2H5v-2a5 5 0 0110 0v2h-2a2 2 0 00-2 2v3a2 2 0 002 2h2a2 2 0 002-2v-5a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <span className="text-white text-xl font-bold">SonicAudio</span>
            </div>
            <p className="text-gray-400 text-sm">Premium audio equipment designed for the most discerning ears. Elevate your auditory experience with our master-tuned gear.</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">SHOP</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Headphones</a></li>
              <li><a href="#" className="hover:text-white transition">Earbuds</a></li>
              <li><a href="#" className="hover:text-white transition">Accessories</a></li>
              <li><a href="#" className="hover:text-white transition">Refurbished</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">COMPANY</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">SUPPORT</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition">Warranty</a></li>
              <li><a href="#" className="hover:text-white transition">FAQs</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-border pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">© 2024 SonicAudio Inc. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition text-sm">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
