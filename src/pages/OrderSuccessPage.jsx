import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const OrderSuccessPage = () => {
  const accessories = [
    { id: 1, name: 'Titan Headphone Stand', price: 29.00, image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop' },
    { id: 2, name: 'Silver Core XLR Cable', price: 149.00, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop' },
    { id: 3, name: 'Zenith Desktop DAC', price: 399.00, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop' },
    { id: 4, name: 'Hard-Shell Travel Case', price: 59.00, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop' }
  ];

  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">Thank you for your order, Alex!</h1>
          <p className="text-gray-400">Order #SE-89234102 • Confirmed Oct 24, 2023</p>
        </div>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-8 mb-8">
          <div className="flex justify-between items-center mb-8">
            {[
              { label: 'Confirmed', date: 'Oct 24, 10:30 AM', active: true, completed: true },
              { label: 'Processing', date: 'In progress', active: true, completed: false },
              { label: 'Shipped', date: 'Pending', active: false, completed: false },
              { label: 'Delivered', date: 'Pending', active: false, completed: false }
            ].map((step, idx) => (
              <div key={idx} className="flex-1 relative">
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${step.completed ? 'bg-primary' : step.active ? 'bg-primary animate-pulse' : 'bg-gray-800'}`}>
                    {step.completed ? (
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : step.active ? (
                      <svg className="w-6 h-6 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                    )}
                  </div>
                  <span className={`font-semibold mb-1 ${step.active ? 'text-white' : 'text-gray-500'}`}>{step.label}</span>
                  <span className="text-gray-500 text-sm">{step.date}</span>
                </div>
                {idx < 3 && <div className={`absolute top-6 left-1/2 w-full h-0.5 ${step.completed ? 'bg-primary' : 'bg-gray-800'}`}></div>}
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-primary hover:bg-blue-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Track My Order
            </button>
            <button className="flex-1 bg-dark-bg border border-gray-800 hover:border-primary text-white py-4 rounded-lg font-semibold transition">
              View Order Details
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
            <h2 className="text-white font-bold text-xl mb-6">Order Items</h2>
            <div className="space-y-4 mb-6">
              <div className="flex gap-4">
                <img src="https://images.unsplash.com/photo-1545127398-14699f92334b?w=80&h=80&fit=crop" alt="Product" className="w-20 h-20 rounded-lg bg-black object-contain" />
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-1">Aria Reference X1 Headphones</h3>
                  <p className="text-gray-400 text-sm mb-2">Professional Open-Back • Matte Black</p>
                  <p className="text-gray-400 text-sm">Qty: 1</p>
                </div>
                <span className="text-primary font-bold">$1,299.00</span>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-4 space-y-3">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white">$1,299.00</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping (Express)</span>
                <span className="text-white">$25.00</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Tax</span>
                <span className="text-white">$104.00</span>
              </div>
              <div className="flex justify-between text-white font-bold text-lg pt-3 border-t border-gray-800">
                <span>Total</span>
                <span className="text-primary">$1,428.00</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
            <h2 className="text-white font-bold text-xl mb-6">Shipping To</h2>
            <div className="mb-6">
              <p className="text-white font-semibold mb-2">Alex Johnson</p>
              <p className="text-gray-400 text-sm">1280 Audiophile Lane</p>
              <p className="text-gray-400 text-sm">Suite 4B</p>
              <p className="text-gray-400 text-sm">San Francisco, CA 94103</p>
              <p className="text-gray-400 text-sm">United States</p>
            </div>
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
              <span className="text-primary text-xs font-bold uppercase tracking-wider">ESTIMATED ARRIVAL</span>
              <p className="text-white font-bold text-lg mt-1">Oct 27 - Oct 29, 2023</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white font-bold text-2xl">Complete your setup</h2>
            <button className="text-primary font-semibold hover:text-blue-400">View All</button>
          </div>
          <div className="grid grid-cols-4 gap-6">
            {accessories.map((item) => (
              <div key={item.id} className="bg-dark-bg border border-gray-800 rounded-xl overflow-hidden hover:border-primary transition group">
                <div className="bg-black p-4">
                  <img src={item.image} alt={item.name} className="w-full h-40 object-contain group-hover:scale-105 transition" />
                </div>
                <div className="p-4">
                  <h3 className="text-white font-semibold text-sm mb-2">{item.name}</h3>
                  <p className="text-primary font-bold mb-3">${item.price.toFixed(2)}</p>
                  <button className="w-full bg-primary hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-semibold transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderSuccessPage;
