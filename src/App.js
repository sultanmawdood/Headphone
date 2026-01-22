import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import UserDashboard from './pages/UserDashboard';
import WishlistPage from './pages/WishlistPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import ProductComparison from './pages/ProductComparison';
import AddressesPage from './pages/AddressesPage';
import SettingsPage from './pages/SettingsPage';
import WirelessPage from './pages/WirelessPage';
import GamingPage from './pages/GamingPage';
import SupportPage from './pages/SupportPage';
import HelpCenter from './pages/HelpCenter';
import HelpArticle from './pages/HelpArticle';
import ReferralPage from './pages/ReferralPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<CatalogPage />} />
        <Route path="/wireless" element={<WirelessPage />} />
        <Route path="/gaming" element={<GamingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/track-order" element={<OrderTrackingPage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/order-history" element={<OrderHistoryPage />} />
        <Route path="/addresses" element={<AddressesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/compare" element={<ProductComparison />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/help/article" element={<HelpArticle />} />
        <Route path="/referral" element={<ReferralPage />} />
      </Routes>
    </Router>
  );
}

export default App;
