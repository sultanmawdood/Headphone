import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const AddressesPage = () => {
  const addresses = [
    { id: 1, name: 'Alex Thompson', type: 'Home', address: '123 High-Fidelity Street', city: 'San Francisco, CA 94103', phone: '+1 (555) 123-4567', isDefault: true },
    { id: 2, name: 'Alex Thompson', type: 'Office', address: '456 Audio District Ave', city: 'Los Angeles, CA 90001', phone: '+1 (555) 987-6543', isDefault: false }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Addresses</h1>
            <p className="text-gray-400">Manage your shipping and billing addresses</p>
          </div>
          <button className="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Address
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {addresses.map((addr) => (
            <div key={addr.id} className="bg-dark-card border border-gray-800 rounded-xl p-6 hover:border-primary transition">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">{addr.type}</h3>
                    {addr.isDefault && <span className="text-primary text-xs font-semibold">DEFAULT</span>}
                  </div>
                </div>
                <button className="text-gray-400 hover:text-red-500 transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <div className="space-y-2 mb-6">
                <p className="text-white font-semibold">{addr.name}</p>
                <p className="text-gray-400 text-sm">{addr.address}</p>
                <p className="text-gray-400 text-sm">{addr.city}</p>
                <p className="text-gray-400 text-sm">{addr.phone}</p>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 bg-dark-bg border border-gray-800 hover:border-primary text-white py-2 rounded-lg font-semibold transition">
                  Edit
                </button>
                {!addr.isDefault && (
                  <button className="flex-1 bg-primary hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition">
                    Set as Default
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AddressesPage;
