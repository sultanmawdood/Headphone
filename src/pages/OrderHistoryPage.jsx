import React from 'react';
import { Package, Eye, Download } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';

const OrderHistoryPage = () => {
  useScrollAnimation();
  const orders = [
    {
      id: '#ORD-2024-001',
      date: '2024-01-15',
      items: 'Sony WH-1000XM5, Carrying Case',
      total: '$428.00',
      status: 'Delivered',
      statusType: 'success',
      trackingNumber: 'TRK123456789'
    },
    {
      id: '#ORD-2024-002',
      date: '2024-01-12',
      items: 'Sennheiser HD 800 S',
      total: '$1,798.00',
      status: 'In Transit',
      statusType: 'info',
      trackingNumber: 'TRK987654321'
    },
    {
      id: '#ORD-2024-003',
      date: '2024-01-08',
      items: 'Audio-Technica ATH-M50x, Cable',
      total: '$169.00',
      status: 'Delivered',
      statusType: 'success',
      trackingNumber: 'TRK456789123'
    },
    {
      id: '#ORD-2024-004',
      date: '2024-01-05',
      items: 'Focal Utopia 2022',
      total: '$4,999.00',
      status: 'Processing',
      statusType: 'warning',
      trackingNumber: 'TRK789123456'
    },
    {
      id: '#ORD-2024-005',
      date: '2024-01-02',
      items: 'Beyerdynamic DT 1990 Pro',
      total: '$599.00',
      status: 'Delivered',
      statusType: 'success',
      trackingNumber: 'TRK321654987'
    }
  ];

  const getStatusDot = (statusType) => {
    const colors = {
      success: 'bg-green-400',
      info: 'bg-[#2563EB]',
      warning: 'bg-yellow-400',
      error: 'bg-red-400'
    };
    
    return `w-3 h-3 rounded-full ${colors[statusType]}`;
  };

  const getStatusText = (status, statusType) => {
    const colors = {
      success: 'text-green-400',
      info: 'text-[#2563EB]',
      warning: 'text-yellow-400',
      error: 'text-red-400'
    };
    
    return `font-medium ${colors[statusType]}`;
  };

  return (
    <div className="bg-[#0B0E14] text-white font-['Inter']">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8 fade-in">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Order History</h1>
            <p className="text-gray-400">Track and manage your recent purchases</p>
          </div>
          <div className="flex gap-3">
            <select className="bg-[#12171D] border border-[#1F2937] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#2563EB]">
              <option>All Orders</option>
              <option>Delivered</option>
              <option>In Transit</option>
              <option>Processing</option>
            </select>
            <button className="bg-[#2563EB] text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl overflow-hidden scale-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1F2937] bg-[#0B0E14]">
                  <th className="text-left p-6 text-gray-400 font-medium text-sm">ORDER ID</th>
                  <th className="text-left p-6 text-gray-400 font-medium text-sm">DATE</th>
                  <th className="text-left p-6 text-gray-400 font-medium text-sm">ITEMS</th>
                  <th className="text-left p-6 text-gray-400 font-medium text-sm">TOTAL</th>
                  <th className="text-left p-6 text-gray-400 font-medium text-sm">STATUS</th>
                  <th className="text-left p-6 text-gray-400 font-medium text-sm">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order.id} className={`border-b border-[#1F2937] hover:bg-[#0B0E14]/50 transition ${index % 2 === 1 ? 'bg-[#0B0E14]/30' : ''}`}>
                    <td className="p-6">
                      <div>
                        <p className="text-white font-medium">{order.id}</p>
                        <p className="text-gray-400 text-sm">{order.trackingNumber}</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <p className="text-white">{new Date(order.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}</p>
                    </td>
                    <td className="p-6">
                      <p className="text-white max-w-xs truncate">{order.items}</p>
                    </td>
                    <td className="p-6">
                      <p className="text-white font-semibold">{order.total}</p>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className={getStatusDot(order.statusType)}></div>
                        <span className={getStatusText(order.status, order.statusType)}>
                          {order.status}
                        </span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-[#2563EB] transition">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-[#2563EB] transition">
                          <Package size={16} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-[#2563EB] transition">
                          <Download size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 fade-in">
          <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <h3 className="text-white font-semibold">Delivered</h3>
            </div>
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-gray-400 text-sm">Orders completed</p>
          </div>
          
          <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 rounded-full bg-[#2563EB]"></div>
              <h3 className="text-white font-semibold">In Transit</h3>
            </div>
            <p className="text-2xl font-bold text-white">3</p>
            <p className="text-gray-400 text-sm">Orders shipping</p>
          </div>
          
          <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <h3 className="text-white font-semibold">Processing</h3>
            </div>
            <p className="text-2xl font-bold text-white">1</p>
            <p className="text-gray-400 text-sm">Orders preparing</p>
          </div>
          
          <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 rounded-full bg-gray-400"></div>
              <h3 className="text-white font-semibold">Total Spent</h3>
            </div>
            <p className="text-2xl font-bold text-white">$8,993</p>
            <p className="text-gray-400 text-sm">This year</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderHistoryPage;