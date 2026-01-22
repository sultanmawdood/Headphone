import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';

const ProductComparison = () => {
  useScrollAnimation();
  const products = [
    {
      name: 'Sennheiser HD 800 S',
      price: '$1,798.00',
      image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=300&h=300&fit=crop',
      specs: {
        driverSize: '56mm Ring Radiator',
        frequencyResponse: '4Hz - 51,000Hz',
        impedance: '300 Ohms',
        noiseCancellation: 'None (Open Back)',
        batteryLife: 'Wired Only',
        wirelessSupport: 'No',
        weight: '330g',
        earcupMaterial: 'Microfiber',
        waterResistance: 'N/A'
      }
    },
    {
      name: 'Sony WH-1000XM5',
      price: '$398.00',
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop',
      specs: {
        driverSize: '30mm Carbon Fiber',
        frequencyResponse: '4Hz - 40,000Hz',
        impedance: '48 Ohms',
        noiseCancellation: 'Auto NC Optimizer',
        batteryLife: 'Up to 30 Hours',
        wirelessSupport: 'Bluetooth 5.2 (LDAC)',
        weight: '250g',
        earcupMaterial: 'Soft Fit Leather',
        waterResistance: 'IPX4'
      }
    },
    {
      name: 'Focal Utopia 2022',
      price: '$4,999.00',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300&h=300&fit=crop',
      specs: {
        driverSize: '40mm Beryllium',
        frequencyResponse: '5Hz - 50,000Hz',
        impedance: '80 Ohms',
        noiseCancellation: 'None (Open Back)',
        batteryLife: 'Wired Only',
        wirelessSupport: 'No',
        weight: '490g',
        earcupMaterial: 'Lambskin Leather',
        waterResistance: 'N/A'
      }
    }
  ];

  const specLabels = [
    { key: 'driverSize', label: 'Driver Size' },
    { key: 'frequencyResponse', label: 'Frequency Response' },
    { key: 'impedance', label: 'Impedance' },
    { key: 'noiseCancellation', label: 'Noise Cancellation' },
    { key: 'batteryLife', label: 'Battery Life' },
    { key: 'wirelessSupport', label: 'Wireless Support' },
    { key: 'weight', label: 'Weight' },
    { key: 'earcupMaterial', label: 'Ear-cup Material' },
    { key: 'waterResistance', label: 'Water Resistance' }
  ];

  return (
    <div className="bg-[#0B0E14] text-white font-['Inter']">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8 fade-in">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-white">Compare Professional Audio</h1>
            <p className="text-gray-400">Side-by-side technical analysis of premium headphones</p>
          </div>
          <button className="bg-[#2563EB] text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
            Share Comparison
          </button>
        </div>

        <div className="mb-6 fade-in">
          <div className="relative">
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search and add headphones to compare..."
              className="w-full bg-[#12171D] border border-[#1F2937] rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        </div>

        <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl overflow-hidden scale-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1F2937]">
                  <th className="text-left p-6 text-gray-400 font-medium w-1/4">TECHNICAL COMPARISON</th>
                  {products.map((product, index) => (
                    <th key={index} className="text-center p-6 w-1/4">
                      <div className="flex flex-col items-center">
                        <div className="w-24 h-24 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="font-semibold text-white mb-2 text-sm">{product.name}</h3>
                        <p className="text-[#2563EB] font-bold text-lg mb-4">{product.price}</p>
                        <button className="w-full bg-[#2563EB] text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition font-medium">
                          Add to Cart
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#1F2937] bg-[#0B0E14]">
                  <td className="p-4 text-gray-400 font-medium text-sm">AUDIO CHARACTERISTICS</td>
                  <td className="p-4"></td>
                  <td className="p-4"></td>
                  <td className="p-4"></td>
                </tr>
                {specLabels.slice(0, 3).map((spec, index) => (
                  <tr key={spec.key} className={`border-b border-[#1F2937] ${index % 2 === 1 ? 'bg-[#0B0E14]' : ''}`}>
                    <td className="p-4 text-gray-400 font-medium text-sm">{spec.label}</td>
                    {products.map((product, productIndex) => (
                      <td key={productIndex} className="p-4 text-center text-white text-sm">{product.specs[spec.key]}</td>
                    ))}
                  </tr>
                ))}
                <tr className="border-b border-[#1F2937] bg-[#0B0E14]">
                  <td className="p-4 text-gray-400 font-medium text-sm">KEY FEATURES</td>
                  <td className="p-4"></td>
                  <td className="p-4"></td>
                  <td className="p-4"></td>
                </tr>
                {specLabels.slice(3, 6).map((spec, index) => (
                  <tr key={spec.key} className={`border-b border-[#1F2937] ${index % 2 === 1 ? 'bg-[#0B0E14]' : ''}`}>
                    <td className="p-4 text-gray-400 font-medium text-sm">{spec.label}</td>
                    {products.map((product, productIndex) => (
                      <td key={productIndex} className="p-4 text-center text-white text-sm">{product.specs[spec.key]}</td>
                    ))}
                  </tr>
                ))}
                <tr className="border-b border-[#1F2937] bg-[#0B0E14]">
                  <td className="p-4 text-gray-400 font-medium text-sm">PHYSICAL DESIGN</td>
                  <td className="p-4"></td>
                  <td className="p-4"></td>
                  <td className="p-4"></td>
                </tr>
                {specLabels.slice(6).map((spec, index) => (
                  <tr key={spec.key} className={`${index === specLabels.slice(6).length - 1 ? '' : 'border-b border-[#1F2937]'} ${index % 2 === 1 ? 'bg-[#0B0E14]' : ''}`}>
                    <td className="p-4 text-gray-400 font-medium text-sm">{spec.label}</td>
                    {products.map((product, productIndex) => (
                      <td key={productIndex} className="p-4 text-center text-white text-sm">{product.specs[spec.key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="border-t border-[#1F2937] p-6">
            <div className="grid grid-cols-4 gap-6">
              <div></div>
              {products.map((product, index) => (
                <div key={index} className="text-center">
                  <button className="text-[#2563EB] hover:text-blue-400 transition font-medium text-sm">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-[#2563EB] to-blue-600 rounded-2xl p-8 fade-in">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Need a custom consultation?</h3>
              <p className="text-blue-100">Our audio engineers can help you find the perfect match for your studio setup.</p>
            </div>
            <button className="bg-white text-[#2563EB] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              BOOK A SESSION
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductComparison;