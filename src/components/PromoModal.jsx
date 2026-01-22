import React, { useState } from 'react';
import { X, Mail, Check, Copy, Truck, Clock } from 'lucide-react';

const PromoModal = ({ isOpen, onClose }) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('AUDIO15');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      {!showSuccess ? (
        /* Newsletter Invite */
        <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-2xl overflow-hidden max-w-4xl w-full grid md:grid-cols-2 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Side - Image */}
          <div className="relative h-64 md:h-auto">
            <img
              src="https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=600&h=800&fit=crop"
              alt="Premium Headphones"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6">
              <span className="bg-[#FACC15] text-black px-4 py-2 rounded-full text-sm font-bold">PROFESSIONAL GRADE</span>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <p className="text-[#FACC15] text-sm font-bold uppercase tracking-wider mb-3">LIMITED TIME INVITE</p>
            <h2 className="text-4xl font-bold text-white mb-4">Join the Audiophile Club</h2>
            <p className="text-gray-300 mb-6">Upgrade your setup. Get <span className="text-[#FACC15] font-bold">15% OFF</span> your first order and exclusive access to limited studio releases.</p>

            <form onSubmit={handleSubmit} className="mb-6">
              <div className="relative mb-4">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#FACC15]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#FACC15] text-black py-4 rounded-lg font-bold hover:bg-[#fcd34d] transition"
              >
                CLAIM MY DISCOUNT
              </button>
            </form>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#FACC15]" />
                <span className="text-gray-400">Free Priority Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#FACC15]" />
                <span className="text-gray-400">Early Product Access</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-400 text-sm mt-6 underline"
            >
              No thanks, I prefer full price
            </button>

            <p className="text-gray-600 text-xs mt-6">BY JOINING, YOU AGREE TO RECEIVE MARKETING EMAILS. UNSUBSCRIBE AT ANY TIME.</p>
          </div>
        </div>
      ) : (
        /* Success State */
        <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-2xl p-12 max-w-md w-full text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="w-24 h-24 bg-[#FACC15]/10 border-4 border-[#FACC15] rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-[#FACC15]" strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-bold text-white mb-3">Welcome to the Club!</h2>
          <p className="text-gray-300 mb-8">Your exclusive access to premium sound starts now. As a thank you, here's a gift for your first order.</p>

          <div className="mb-6">
            <p className="text-[#FACC15] text-sm font-bold uppercase tracking-wider mb-3">YOUR UNIQUE DISCOUNT CODE</p>
            <div className="bg-[#1a1a1a] border-2 border-[#FACC15] rounded-lg p-6 mb-4">
              <p className="text-white text-3xl font-bold tracking-wider mb-2">AUDIO15</p>
              <button
                onClick={handleCopy}
                className="text-[#FACC15] hover:text-[#fcd34d] transition flex items-center gap-2 mx-auto"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span className="text-sm font-semibold">{copied ? 'COPIED!' : 'COPY'}</span>
              </button>
            </div>
            <p className="text-gray-500 text-xs">VALID FOR 48 HOURS ON YOUR FIRST PURCHASE OVER $200</p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-[#FACC15] text-black py-4 rounded-lg font-bold hover:bg-[#fcd34d] transition mb-3"
          >
            Start Shopping
          </button>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-400 text-sm"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};

export default PromoModal;