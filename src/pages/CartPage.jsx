import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Sennheiser HD 800 S',
      color: 'Matte Black',
      type: 'Open-Back Reference',
      price: 1599.00,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=200&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'Premium XLR Cable',
      color: 'Braided Silver',
      type: '1.5 Meters',
      price: 149.00,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&h=200&fit=crop'
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  const frequentlyBought = [
    {
      id: 3,
      name: 'Aluminum Headphone Stand',
      price: 45.00,
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=150&h=150&fit=crop'
    },
    {
      id: 4,
      name: 'Pro Carrying Case',
      price: 89.00,
      image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=150&h=150&fit=crop'
    }
  ];

  const updateQuantity = (id, delta) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'AUDIO2024') {
      setDiscount(0.1);
      setPromoApplied(true);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const subtotalAfterDiscount = subtotal - discountAmount;
  const tax = subtotalAfterDiscount * 0.0825;
  const total = subtotalAfterDiscount + tax;

  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <nav className="text-gray-400 text-sm mb-6">
          <span>Home</span> <span className="mx-2">&gt;</span> <span className="text-white">Shopping Cart</span>
        </nav>

        <h1 className="text-5xl font-bold text-white mb-3">Shopping Cart</h1>
        <p className="text-gray-400 text-lg mb-12">You have {cartItems.length} items in your selection ready for professional audio excellence.</p>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-6 mb-12">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-dark-card border border-gray-800 rounded-xl p-8 flex gap-6">
                  <div className="w-32 h-32 bg-black rounded-lg flex items-center justify-center p-4">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-3">
                      <div>
                        <h3 className="text-white font-bold text-xl mb-1">{item.name}</h3>
                        <p className="text-gray-400">Color: {item.color} | {item.type}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition h-8"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center gap-4 bg-dark-bg rounded-lg p-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-10 h-10 text-white hover:text-primary transition text-xl font-bold"
                        >
                          -
                        </button>
                        <span className="text-white w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-10 h-10 text-white hover:text-primary transition text-xl font-bold"
                        >
                          +
                        </button>
                      </div>
                      <div className="text-primary text-3xl font-bold">${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-dark-card border border-gray-800 rounded-xl p-8">
              <h2 className="text-white font-bold text-2xl mb-6">Frequently Bought Together</h2>
              <div className="grid grid-cols-2 gap-6">
                {frequentlyBought.map((item) => (
                  <div key={item.id} className="bg-dark-bg border border-gray-800 rounded-xl p-6 flex gap-4">
                    <div className="w-24 h-24 bg-black rounded-lg flex items-center justify-center p-3">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-2">{item.name}</h4>
                      <p className="text-gray-400 mb-3">${item.price.toFixed(2)}</p>
                      <button className="text-primary text-sm font-bold hover:text-blue-400 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-dark-card border border-gray-800 rounded-xl p-8 sticky top-24">
              <h2 className="text-white font-bold text-2xl mb-8">Order Summary</h2>
              
              <div className="space-y-5 mb-8">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal ({cartItems.length} items)</span>
                  <span className="text-white font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Discount (10%)</span>
                    <span className="text-green-500 font-semibold">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-400">Estimated Shipping</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Tax estimate</span>
                  <span className="text-white font-semibold">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-gray-800 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-xl">Total</span>
                  <span className="text-primary text-4xl font-bold">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mb-8">
                <label className="text-gray-400 text-sm font-semibold mb-3 block uppercase tracking-wider">PROMO CODE</label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="AUDIO2024"
                    className="flex-1 bg-dark-bg border border-gray-800 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                  />
                  <button 
                    onClick={applyPromo}
                    className="bg-dark-bg border border-gray-800 hover:border-primary hover:bg-primary text-white px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <button className="w-full bg-primary hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 mb-8 transition">
                Proceed to Checkout
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  Secure checkout with SSL encryption
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                  </svg>
                  Standard delivery in 3-5 business days
                </div>
              </div>

              <button className="w-full mt-6 text-gray-400 hover:text-white flex items-center justify-center gap-2 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CartPage;
