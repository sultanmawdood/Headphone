import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const OrderTrackingPage = () => {
  const [orderNumber, setOrderNumber] = useState('#HE-99231');
  const [email, setEmail] = useState('alex.j@premium.com');

  const shippingHistory = [
    { status: 'Arrived at Sorting Facility', location: 'Chicago Regional Hub, IL', time: 'TODAY, 10:45 AM', active: true },
    { status: 'Departed Origin Facility', location: 'Los Angeles Logistics Center, CA', time: 'YESTERDAY, 08:20 PM', active: false },
    { status: 'Order Confirmed & Processed', location: 'SonicPro Audio Warehouse A1', time: 'DEC 20, 03:15 PM', active: false }
  ];

  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold text-white mb-3">Track Your Gear</h1>
        <p className="text-gray-400 text-lg mb-8">Enter your credentials to see real-time logistics for your high-end audio equipment.</p>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-white font-semibold mb-3 block">Order Number</label>
              <div className="flex items-center bg-dark-bg border border-gray-800 rounded-lg px-4 py-3">
                <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                </svg>
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="flex-1 bg-transparent text-white focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-white font-semibold mb-3 block">Email Address</label>
              <div className="flex items-center bg-dark-bg border border-gray-800 rounded-lg px-4 py-3">
                <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent text-white focus:outline-none"
                />
              </div>
            </div>
          </div>
          <button className="w-full md:w-auto bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold mt-6 flex items-center justify-center gap-2 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            Track Order
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                  </svg>
                  <h2 className="text-white font-bold text-xl">Live Tracking</h2>
                </div>
                <span className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-xs font-bold">● IN TRANSIT</span>
              </div>
              <div className="bg-dark-bg rounded-xl h-96 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 600 400" className="w-full h-full">
                    <path d="M100,200 Q200,100 300,200 T500,200" stroke="#2563EB" strokeWidth="3" fill="none" strokeDasharray="10,5" />
                  </svg>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-primary p-6 rounded-full animate-pulse">
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-dark-card border border-gray-800 px-6 py-3 rounded-lg">
                  <p className="text-white font-bold">CURRENT HUB: CHICAGO, IL</p>
                </div>
              </div>
            </div>

            <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-white font-bold text-xl">Shipping History</h2>
              </div>
              <div className="space-y-6">
                {shippingHistory.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.active ? 'bg-primary' : 'bg-gray-800'}`}>
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {idx < shippingHistory.length - 1 && <div className="w-0.5 h-16 bg-gray-800 my-2"></div>}
                    </div>
                    <div className="flex-1 pb-6">
                      <h3 className="text-white font-semibold mb-1">{item.status}</h3>
                      <p className="text-gray-400 text-sm mb-1">{item.location}</p>
                      <p className="text-gray-500 text-xs">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
              <h2 className="text-white font-bold text-xl mb-6">Order Details</h2>
              <p className="text-gray-400 text-sm mb-4">#HE-99231</p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <img src="https://images.unsplash.com/photo-1545127398-14699f92334b?w=80&h=80&fit=crop" alt="Product" className="w-20 h-20 rounded-lg bg-black object-contain" />
                  <div>
                    <h3 className="text-white font-semibold mb-1">Aetheria Pro-X Wireless</h3>
                    <p className="text-gray-400 text-sm mb-2">Carbon Black / Studio Edition</p>
                    <p className="text-primary font-bold">$549.00</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=80&h=80&fit=crop" alt="Product" className="w-20 h-20 rounded-lg bg-black object-contain" />
                  <div>
                    <h3 className="text-white font-semibold mb-1">SonicGold XLR Cable</h3>
                    <p className="text-gray-400 text-sm mb-2">2m / Braided Shielding</p>
                    <p className="text-primary font-bold">$89.00</p>
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-800 mt-6 pt-6 space-y-3">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">$638.00</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Express Shipping</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg pt-3 border-t border-gray-800">
                  <span>Total</span>
                  <span className="text-primary">$638.00</span>
                </div>
              </div>
            </div>

            <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
              <h2 className="text-white font-bold text-xl mb-6">Delivery Address</h2>
              <p className="text-white font-semibold mb-2">Alex Johnson</p>
              <p className="text-gray-400 text-sm">123 High-Fidelity Street</p>
              <p className="text-gray-400 text-sm">Apt 4B - Audio District</p>
              <p className="text-gray-400 text-sm">Chicago, IL 60601</p>
              <p className="text-gray-400 text-sm mb-6">United States</p>
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">ESTIMATED ARRIVAL</span>
                <p className="text-white font-bold text-lg mt-1">Thursday, Dec 23</p>
              </div>
            </div>

            <button className="w-full bg-dark-bg border border-gray-800 hover:border-primary text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              Contact Support
            </button>

            <button className="w-full bg-dark-bg border border-gray-800 hover:border-primary text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Invoice
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderTrackingPage;
