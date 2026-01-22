import React from 'react';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';

const WishlistPage = () => {
  useScrollAnimation();
  const wishlistItems = [
    {
      id: 1,
      name: 'Sony WH-1000XM5',
      price: '$398.00',
      originalPrice: '$449.00',
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop',
      status: 'In Stock',
      statusType: 'success',
      badge: 'Price Drop',
      badgeType: 'info'
    },
    {
      id: 2,
      name: 'Sennheiser HD 800 S',
      price: '$1,798.00',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=300&h=300&fit=crop',
      status: 'In Stock',
      statusType: 'success',
      badge: null,
      badgeType: null
    },
    {
      id: 3,
      name: 'Focal Utopia 2022',
      price: '$4,999.00',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300&h=300&fit=crop',
      status: 'Limited Stock',
      statusType: 'warning',
      badge: null,
      badgeType: null
    },
    {
      id: 4,
      name: 'Audio-Technica ATH-M50x',
      price: '$149.00',
      originalPrice: '$169.00',
      image: 'https://images.unsplash.com/photo-1558756520-22cfe5d382ca?w=300&h=300&fit=crop',
      status: 'In Stock',
      statusType: 'success',
      badge: 'Price Drop',
      badgeType: 'info'
    }
  ];

  const getStatusBadge = (status, type) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-medium";
    const typeClasses = {
      success: "bg-green-500/20 text-green-400 border border-green-500/30",
      warning: "bg-red-500/20 text-red-400 border border-red-500/30",
      info: "bg-blue-500/20 text-blue-400 border border-blue-500/30"
    };
    
    return `${baseClasses} ${typeClasses[type]}`;
  };

  const getBadge = (badge, type) => {
    if (!badge) return null;
    
    const baseClasses = "px-3 py-1 rounded-full text-xs font-medium";
    const typeClasses = {
      info: "bg-[#2563EB]/20 text-[#2563EB] border border-[#2563EB]/30"
    };
    
    return `${baseClasses} ${typeClasses[type]}`;
  };

  return (
    <div className="bg-[#0B0E14] text-white font-['Inter']">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8 fade-in">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">My Wishlist</h1>
            <p className="text-gray-400">{wishlistItems.length} items saved for later</p>
          </div>
          <button className="bg-[#2563EB] text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium">
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 fade-in">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-6 hover:border-[#2563EB]/50 transition group">
              <div className="relative mb-4">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-48 object-cover rounded-lg bg-gray-800"
                />
                <button className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-sm rounded-full hover:bg-red-500/20 transition group">
                  <Heart size={16} className="text-red-400 fill-current" />
                </button>
                
                {item.badge && (
                  <div className="absolute top-3 left-3">
                    <span className={getBadge(item.badge, item.badgeType)}>
                      {item.badge}
                    </span>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <h3 className="text-white font-semibold mb-2 line-clamp-2">{item.name}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#2563EB] font-bold text-lg">{item.price}</span>
                  {item.originalPrice && (
                    <span className="text-gray-500 line-through text-sm">{item.originalPrice}</span>
                  )}
                </div>

                <div className="mb-4">
                  <span className={getStatusBadge(item.status, item.statusType)}>
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-[#2563EB] text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition font-medium flex items-center justify-center gap-2">
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
                <button className="p-2 bg-[#1F2937] text-gray-400 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {wishlistItems.length === 0 && (
          <div className="text-center py-16">
            <Heart size={64} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Your wishlist is empty</h3>
            <p className="text-gray-400 mb-6">Start adding items you love to keep track of them</p>
            <button className="bg-[#2563EB] text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium">
              Browse Products
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default WishlistPage;