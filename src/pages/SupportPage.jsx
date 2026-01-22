import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';

const SupportPage = () => {
  useScrollAnimation();
  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12 fade-in">
          <h1 className="text-5xl font-bold text-white mb-4">Support Center</h1>
          <p className="text-gray-400 text-lg">We're here to help. Get answers to your questions 24/7.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12 scale-in">
          <div className="bg-dark-card border border-gray-800 rounded-xl p-8 text-center hover:border-primary transition">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 className="text-white font-bold text-xl mb-2">Live Chat</h3>
            <p className="text-gray-400 mb-4">Chat with our support team</p>
            <button className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition">Start Chat</button>
          </div>

          <div className="bg-dark-card border border-gray-800 rounded-xl p-8 text-center hover:border-primary transition">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-white font-bold text-xl mb-2">Email Support</h3>
            <p className="text-gray-400 mb-4">Get help via email</p>
            <button className="bg-dark-bg border border-gray-800 hover:border-primary text-white px-6 py-2 rounded-lg font-semibold transition">Send Email</button>
          </div>

          <div className="bg-dark-card border border-gray-800 rounded-xl p-8 text-center hover:border-primary transition">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-white font-bold text-xl mb-2">Phone Support</h3>
            <p className="text-gray-400 mb-4">Call us directly</p>
            <button className="bg-dark-bg border border-gray-800 hover:border-primary text-white px-6 py-2 rounded-lg font-semibold transition">Call Now</button>
          </div>
        </div>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-8 fade-in">
          <h2 className="text-white font-bold text-2xl mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'What is your return policy?', a: 'We offer a 30-day return policy on all products.' },
              { q: 'Do you ship internationally?', a: 'Yes, we ship to over 100 countries worldwide.' },
              { q: 'How long is the warranty?', a: 'All products come with a 2-year manufacturer warranty.' },
              { q: 'Can I track my order?', a: 'Yes, you will receive a tracking number via email once your order ships.' }
            ].map((faq, idx) => (
              <div key={idx} className="bg-dark-bg border border-gray-800 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SupportPage;
