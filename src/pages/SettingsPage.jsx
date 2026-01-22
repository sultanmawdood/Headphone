import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const SettingsPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
          <p className="text-gray-400">Manage your account preferences and security</p>
        </div>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-6">
          <h2 className="text-white font-bold text-xl mb-6">Account Information</h2>
          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Full Name</label>
              <input type="text" defaultValue="Alex Thompson" className="w-full bg-dark-bg border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Email Address</label>
              <input type="email" defaultValue="alex@example.com" className="w-full bg-dark-bg border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Phone Number</label>
              <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full bg-dark-bg border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary" />
            </div>
          </div>
        </div>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-6">
          <h2 className="text-white font-bold text-xl mb-6">Security</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-dark-bg rounded-lg">
              <div>
                <h3 className="text-white font-semibold mb-1">Two-Factor Authentication</h3>
                <p className="text-gray-400 text-sm">Add an extra layer of security</p>
              </div>
              <button className="bg-green-500/20 text-green-500 px-4 py-2 rounded-lg font-semibold">Enabled</button>
            </div>
            <div className="flex justify-between items-center p-4 bg-dark-bg rounded-lg">
              <div>
                <h3 className="text-white font-semibold mb-1">Change Password</h3>
                <p className="text-gray-400 text-sm">Update your password regularly</p>
              </div>
              <button className="bg-dark-card border border-gray-800 hover:border-primary text-white px-4 py-2 rounded-lg font-semibold transition">Change</button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button className="bg-dark-card border border-gray-800 hover:border-primary text-white px-6 py-3 rounded-lg font-semibold transition">Cancel</button>
          <button className="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold transition">Save Changes</button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
