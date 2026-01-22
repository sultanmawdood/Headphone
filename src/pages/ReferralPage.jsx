import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { Mail, Copy, Check, Link as LinkIcon, ShoppingBag, CreditCard } from 'lucide-react';

const ReferralPage = () => {
  useScrollAnimation();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('sonice-elite.com/ref/ac789234');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#080808] text-white font-['Inter'] min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="grid lg:grid-cols-2 gap-0 fade-in">
        <div className="h-[500px] lg:h-[600px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop" 
            alt="Premium Headphones" 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-8 left-8">
            <span className="bg-[#FACC15] text-black px-4 py-2 rounded-full text-sm font-bold">EXCLUSIVE REWARDS</span>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#080808] p-12 lg:p-16 flex flex-col justify-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-[#FACC15] mb-6">GIVE $20, GET $20.</h1>
          <p className="text-gray-300 text-lg mb-8">Invite your fellow audiophiles to the Elite circle. When they make their first purchase, you both get $20 in store credit.</p>
          
          <div className="mb-6">
            <label className="text-sm text-gray-400 uppercase tracking-wider mb-3 block">INVITE VIA EMAIL</label>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  placeholder="friend@audiophile.com"
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#FACC15]"
                />
              </div>
              <button className="bg-[#FACC15] text-black px-8 py-4 rounded-lg font-bold hover:bg-[#fcd34d] transition flex items-center gap-2">
                SEND
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400 uppercase tracking-wider mb-3 block">OR SHARE ON SOCIAL</label>
            <div className="flex gap-3">
              <button className="bg-[#1a1a1a] border border-[#2a2a2a] p-4 rounded-lg hover:border-[#FACC15] transition">
                <Mail className="w-5 h-5 text-gray-400" />
              </button>
              <button className="bg-[#1a1a1a] border border-[#2a2a2a] p-4 rounded-lg hover:border-[#FACC15] transition">
                <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </button>
              <button className="bg-[#1a1a1a] border border-[#2a2a2a] p-4 rounded-lg hover:border-[#FACC15] transition">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-8 p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg">
            <p className="text-gray-400 text-sm italic">"The clarity is unmatched. My friends need to hear this."</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* How It Works */}
        <div className="text-center mb-16 scale-in">
          <h2 className="text-4xl font-bold text-white mb-12">HOW IT WORKS</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8">
              <div className="w-16 h-16 bg-[#FACC15]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <LinkIcon className="w-8 h-8 text-[#FACC15]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">1. SHARE THE LINK</h3>
              <p className="text-gray-400">Copy your unique referral link and send it to your friends via any platform.</p>
            </div>

            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8">
              <div className="w-16 h-16 bg-[#FACC15]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-8 h-8 text-[#FACC15]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">2. THEY PURCHASE</h3>
              <p className="text-gray-400">They get $20 off their first order of $100 or more using your unique link.</p>
            </div>

            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8">
              <div className="w-16 h-16 bg-[#FACC15]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-8 h-8 text-[#FACC15]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">3. EARN $20 CREDIT</h3>
              <p className="text-gray-400">A $20 credit is automatically added to your SonicElite account for every referral.</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 fade-in">
          {/* Referral Link */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-3">Your Referral Link</h3>
            <p className="text-gray-400 mb-6">Copy this link and paste it into your favorite chat apps.</p>
            
            <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-4 mb-4 flex items-center justify-between">
              <span className="text-[#FACC15] font-mono">sonice-elite.com/ref/ac789234</span>
              <button 
                onClick={handleCopy}
                className="bg-[#1a1a1a] border border-[#FACC15] text-[#FACC15] px-4 py-2 rounded-lg hover:bg-[#FACC15] hover:text-black transition flex items-center gap-2"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'COPIED' : 'COPY'}
              </button>
            </div>

            <button className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white py-3 rounded-lg hover:border-[#FACC15] transition font-semibold">
              COPY LINK TO CLIPBOARD
            </button>
          </div>

          {/* Rewards Dashboard */}
          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] rounded-2xl p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Your Rewards Dashboard</h3>
                <p className="text-gray-400 text-sm">Keep track of your influence.</p>
              </div>
              <div className="text-right">
                <p className="text-5xl font-bold text-[#FACC15]">$140</p>
                <p className="text-gray-400 text-sm">TOTAL EARNED</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-4">
                <p className="text-gray-400 text-xs uppercase mb-1">JOINED</p>
                <p className="text-white text-2xl font-bold">7</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-4">
                <p className="text-gray-400 text-xs uppercase mb-1">PENDING</p>
                <p className="text-white text-2xl font-bold">2</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-4">
                <p className="text-gray-400 text-xs uppercase mb-1">CREDITS USED</p>
                <p className="text-white text-2xl font-bold">$60</p>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <p className="text-white font-semibold">Progress to VIP Status</p>
                <p className="text-[#FACC15] text-sm font-bold">3 more to 10% lifetime discount</p>
              </div>
              <div className="w-full bg-[#0a0a0a] rounded-full h-3 overflow-hidden">
                <div className="bg-[#FACC15] h-full rounded-full" style={{ width: '70%' }}></div>
              </div>
              <div className="flex gap-2 mt-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-gray-400">1 week ago: $20 added</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                  <span className="text-gray-400">2 days ago: Pending...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ReferralPage;