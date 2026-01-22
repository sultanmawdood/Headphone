import React from 'react';
import { User, ShoppingBag, Heart, Settings, CreditCard, Package, Bell, LogOut } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';

const UserDashboard = () => {
  useScrollAnimation();
  const menuItems = [
    { icon: User, label: 'Profile', active: true },
    { icon: ShoppingBag, label: 'Orders', active: false },
    { icon: Heart, label: 'Wishlist', active: false },
    { icon: CreditCard, label: 'Payment', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  const quickAccessCards = [
    { title: 'Total Orders', value: '24', change: '+12%', icon: Package },
    { title: 'Wishlist Items', value: '8', change: '+3', icon: Heart },
    { title: 'Notifications', value: '5', change: 'New', icon: Bell },
  ];

  return (
    <div className="bg-[#0B0E14] text-white font-['Inter']">
      <Navbar />
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-[#12171D] border-r border-[#1F2937] min-h-screen p-6">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Dashboard</h2>
            <p className="text-gray-400 text-sm">Manage your account</p>
          </div>
          
          <nav className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    item.active 
                      ? 'bg-[#2563EB] text-white' 
                      : 'text-gray-400 hover:text-white hover:bg-[#1F2937]'
                  }`}
                >
                  <Icon size={20} strokeWidth={1.5} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-8">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-[#1F2937] transition">
              <LogOut size={20} strokeWidth={1.5} />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back, John</h1>
            <p className="text-gray-400">Here's what's happening with your account</p>
          </div>

          {/* Quick Access Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {quickAccessCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className="bg-[#12171D]/60 backdrop-blur-sm border border-[#1F2937]/50 rounded-2xl p-6 hover:border-[#2563EB]/50 transition"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon size={24} strokeWidth={1.5} className="text-[#2563EB]" />
                    <span className="text-green-400 text-sm font-medium">{card.change}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{card.value}</h3>
                  <p className="text-gray-400 text-sm">{card.title}</p>
                </div>
              );
            })}
          </div>

          {/* Payment Methods */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Visa Card */}
            <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Payment Methods</h3>
              
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gray-700/20 to-transparent rounded-full -mr-16 -mt-16"></div>
                
                <div className="flex justify-between items-start mb-8">
                  <div className="text-white">
                    <p className="text-sm text-gray-400 mb-1">Balance</p>
                    <p className="text-2xl font-bold">$2,847.50</p>
                  </div>
                  <div className="text-right">
                    <svg className="w-12 h-8" viewBox="0 0 48 32" fill="none">
                      <rect width="48" height="32" rx="4" fill="white"/>
                      <path d="M18.5 11.5h-4v9h4v-9zm6.5 0h-4l-1 4.5 1 4.5h4l1-4.5-1-4.5zm6.5 0h-4v9h4v-9z" fill="#1A1F71"/>
                      <path d="M31 11.5h-4v9h4v-9z" fill="#FF5F00"/>
                    </svg>
                  </div>
                </div>
                
                <div className="mb-6">
                  <p className="text-gray-400 text-sm mb-2">Card Number</p>
                  <p className="text-white text-lg font-mono tracking-wider">**** **** **** 4242</p>
                </div>
                
                <div className="flex justify-between">
                  <div>
                    <p className="text-gray-400 text-xs mb-1">Valid Thru</p>
                    <p className="text-white text-sm font-mono">12/26</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">CVV</p>
                    <p className="text-white text-sm font-mono">***</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button className="flex-1 bg-[#2563EB] text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition">
                  Edit
                </button>
                <button className="flex-1 bg-[#1F2937] text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-600 transition">
                  Manage
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
              
              <div className="space-y-4">
                {[
                  { action: 'Order placed', item: 'Sony WH-1000XM5', time: '2 hours ago', amount: '$398.00' },
                  { action: 'Payment processed', item: 'Sennheiser HD 800 S', time: '1 day ago', amount: '$1,798.00' },
                  { action: 'Wishlist updated', item: 'Focal Utopia 2022', time: '3 days ago', amount: null },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-[#0B0E14]/50 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-gray-400 text-sm">{activity.item}</p>
                      <p className="text-gray-500 text-xs">{activity.time}</p>
                    </div>
                    {activity.amount && (
                      <p className="text-[#2563EB] font-bold">{activity.amount}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UserDashboard;