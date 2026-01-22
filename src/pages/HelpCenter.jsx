import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { Package, RefreshCw, Headphones, CreditCard, Shield, Lock, MessageCircle, Mail, Phone } from 'lucide-react';

const HelpCenter = () => {
  useScrollAnimation();

  const categories = [
    {
      icon: Package,
      title: 'Shipping & Delivery',
      image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&h=200&fit=crop',
      links: ['Track your package →', 'International shipping rates →', 'Estimated delivery times →']
    },
    {
      icon: RefreshCw,
      title: 'Returns & Refunds',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop',
      links: ['30-day satisfaction policy →', 'Start a return request →', 'Refund status & timelines →']
    },
    {
      icon: Headphones,
      title: 'Product Support',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=200&fit=crop',
      links: ['Firmware updates guide →', 'Bluetooth pairing issues →', 'Cleaning your audio gear →']
    },
    {
      icon: CreditCard,
      title: 'Orders & Payment',
      image: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=400&h=200&fit=crop',
      links: ['Accepted payment methods →', 'Download your invoices →', 'Modify or cancel an order →']
    },
    {
      icon: Shield,
      title: 'Warranty Information',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=200&fit=crop',
      links: ['Register your product →', 'Limited warranty terms →', 'Submit a warranty claim →']
    },
    {
      icon: Lock,
      title: 'Account Security',
      image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=400&h=200&fit=crop',
      links: ['Reset your password →', 'Enable 2FA authentication →', 'Manage privacy settings →']
    }
  ];

  return (
    <div className="bg-[#0B0E14] text-white font-['Inter'] min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12 fade-in">
          <h1 className="text-5xl font-bold text-white mb-4">Help Center & FAQ Hub</h1>
          <p className="text-gray-400 text-lg mb-8">Premium support for audiophiles. Find answers to technical questions, track orders, and manage your account.</p>
          
          <div className="max-w-2xl mx-auto relative">
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="How can we help you today?"
              className="w-full bg-[#12171D] border border-[#1F2937] rounded-lg pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        </div>

        <div className="flex justify-between items-center mb-8 fade-in">
          <h2 className="text-2xl font-bold text-white">Browse by Category</h2>
          <Link to="#" className="text-[#2563EB] hover:text-blue-400 transition">View all articles</Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 scale-in">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link key={index} to="/help/article" className="bg-[#12171D] border border-[#1F2937] rounded-2xl overflow-hidden hover:border-[#2563EB] transition group">
                <div className="h-40 overflow-hidden">
                  <img src={category.image} alt={category.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-5 h-5 text-[#2563EB]" />
                    <h3 className="text-white font-bold text-lg">{category.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {category.links.map((link, idx) => (
                      <li key={idx} className="text-gray-400 hover:text-white transition text-sm">{link}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-12 fade-in">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-3">Still need help?</h2>
            <p className="text-gray-400">Our audio specialists are available to assist you via multiple channels.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#0B0E14] border border-[#1F2937] rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-[#2563EB]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-[#2563EB]" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Live Chat</h3>
              <p className="text-gray-400 text-sm mb-4">Average response: 2 mins</p>
              <button className="w-full bg-[#2563EB] text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition">
                Start Chat
              </button>
            </div>

            <div className="bg-[#0B0E14] border border-[#1F2937] rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-[#2563EB]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-[#2563EB]" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Email Support</h3>
              <p className="text-gray-400 text-sm mb-4">Average response: 24h</p>
              <button className="w-full bg-[#0B0E14] border border-[#2563EB] text-[#2563EB] py-3 px-6 rounded-lg font-semibold hover:bg-[#2563EB] hover:text-white transition">
                Send Email
              </button>
            </div>

            <div className="bg-[#0B0E14] border border-[#1F2937] rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-[#2563EB]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-[#2563EB]" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Premium Support</h3>
              <p className="text-gray-400 text-sm mb-4">Mon-Fri, 9am - 6pm EST</p>
              <button className="w-full bg-[#0B0E14] border border-[#2563EB] text-[#2563EB] py-3 px-6 rounded-lg font-semibold hover:bg-[#2563EB] hover:text-white transition">
                +1 (800) SONIC-EL
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HelpCenter;