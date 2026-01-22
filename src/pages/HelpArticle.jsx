import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { ChevronRight, Clock, Share2, Printer, AlertTriangle, CheckCircle, MessageCircle, RotateCcw, Battery, Wifi } from 'lucide-react';

const HelpArticle = () => {
  useScrollAnimation();

  const sidebarLinks = [
    { icon: Wifi, label: 'Pairing Guide', active: true },
    { icon: RotateCcw, label: 'Reset Procedures', active: false },
    { icon: Battery, label: 'Battery Care', active: false },
    { icon: CheckCircle, label: 'Firmware Updates', active: false },
    { icon: AlertTriangle, label: 'Bluetooth FAQ', active: false }
  ];

  const relatedArticles = [
    { icon: RotateCcw, title: 'Factory Reset Guide', description: 'Learn how to wipe your device settings and start fresh with...' },
    { icon: Battery, title: 'Battery Maintenance', description: 'Best practices for long-term battery health and optimal...' },
    { icon: CheckCircle, title: 'Advanced EQ Setup', description: 'Customizing your sound profile using the AudioPro mobile...' }
  ];

  return (
    <div className="bg-[#0B0E14] text-white font-['Inter'] min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[#12171D] border border-[#1F2937] rounded-2xl p-6 sticky top-8">
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">WIRELESS CONNECTIVITY</h3>
              <nav className="space-y-2 mb-8">
                {sidebarLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={index}
                      to="#"
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                        link.active ? 'bg-[#2563EB] text-white' : 'text-gray-400 hover:text-white hover:bg-[#1F2937]'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-sm">{link.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="bg-[#2563EB]/10 border border-[#2563EB]/30 rounded-xl p-4">
                <h4 className="text-white font-bold mb-2">NEED MORE HELP?</h4>
                <p className="text-gray-400 text-sm mb-4">Our audio experts are available 24/7 via live chat.</p>
                <button className="w-full bg-[#2563EB] text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2">
                  <MessageCircle size={16} />
                  Start Chat
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-6 fade-in">
              <Link to="/help" className="hover:text-white transition">Support</Link>
              <ChevronRight size={16} />
              <Link to="#" className="hover:text-white transition">Wireless Connectivity</Link>
              <ChevronRight size={16} />
              <span className="text-white">Pairing Guide</span>
            </div>

            {/* Article Header */}
            <div className="mb-8 fade-in">
              <h1 className="text-4xl font-bold text-white mb-4">How to pair your wireless headphones</h1>
              <div className="flex items-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>Updated Oct 24, 2023</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>4 min read</span>
                </div>
                <div className="flex items-center gap-4 ml-auto">
                  <button className="hover:text-white transition"><Printer size={18} /></button>
                  <button className="hover:text-white transition"><Share2 size={18} /></button>
                </div>
              </div>
            </div>

            {/* Introduction */}
            <div className="bg-[#12171D] border border-[#1F2937] rounded-xl p-6 mb-8 fade-in">
              <p className="text-gray-300 leading-relaxed">
                AudioPro wireless headphones use the latest Bluetooth 5.3 technology to provide a seamless, low-latency audio experience. To get started, you'll need to put your headphones into "Discovery Mode" to allow your source device to find them.
              </p>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="mb-8 scale-in">
              <h2 className="text-2xl font-bold text-white mb-6">Step-by-Step Instructions</h2>

              {/* Step 1 */}
              <div className="mb-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xl">1</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-2">Enable Pairing Mode</h3>
                    <p className="text-gray-400">Ensure your headphones are powered off. Press and hold the power button for 5 seconds until the LED indicator light flashes alternating blue and white.</p>
                  </div>
                </div>
                <div className="bg-[#1a2332] border border-[#1F2937] rounded-xl p-8 ml-16">
                  <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-[#2563EB]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Wifi className="w-8 h-8 text-[#2563EB]" />
                      </div>
                      <p className="text-gray-500 text-sm">Diagram: Locating the Pairing Button</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="mb-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xl">2</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-2">Search on Your Device</h3>
                    <p className="text-gray-400 mb-4">Navigate to the Bluetooth settings on your smartphone, tablet, or computer. Ensure Bluetooth is toggled "On" and select "AudioPro-X1" from the list of available devices.</p>
                    <ul className="space-y-2 text-gray-400 text-sm">
                      <li>• iOS: Settings → Bluetooth</li>
                      <li>• Android: Settings → Connected Devices → Pair new device</li>
                      <li>• macOS/Windows: System Settings → Bluetooth</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xl">3</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-2">Confirmation</h3>
                    <p className="text-gray-400">Once selected, the LED indicator will stop flashing and remain a solid blue for 3 seconds. You will also hear a voice prompt saying <span className="text-[#2563EB]">"Connected."</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Troubleshooting Tips */}
            <div className="bg-[#12171D] border border-[#1F2937] rounded-xl p-6 mb-8 fade-in">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-yellow-500" />
                <h3 className="text-white font-bold text-xl">Troubleshooting Tips</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">If the device doesn't appear, try toggling your phone's Bluetooth off and back on.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">Ensure the headphones are within 3 feet (1 meter) of your device during pairing.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">Make sure the headphones aren't already connected to another previously paired device.</span>
                </li>
              </ul>
            </div>

            {/* Feedback Section */}
            <div className="bg-[#12171D] border border-[#1F2937] rounded-xl p-6 mb-8 fade-in">
              <h3 className="text-white font-bold text-lg mb-2">Was this article helpful?</h3>
              <p className="text-gray-400 text-sm mb-4">Your feedback helps us improve our support documentation.</p>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-[#2563EB] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                  Yes
                </button>
                <button className="flex items-center gap-2 bg-[#1F2937] text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.105-1.79l-.05-.025A4 4 0 0011.055 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                  </svg>
                  No
                </button>
              </div>
            </div>

            {/* Related Articles */}
            <div className="fade-in">
              <h3 className="text-white font-bold text-2xl mb-6">Related Articles</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedArticles.map((article, index) => {
                  const Icon = article.icon;
                  return (
                    <Link key={index} to="#" className="bg-[#12171D] border border-[#1F2937] rounded-xl p-6 hover:border-[#2563EB] transition group">
                      <div className="w-12 h-12 bg-[#2563EB]/10 rounded-full flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-[#2563EB]" />
                      </div>
                      <h4 className="text-white font-bold mb-2 group-hover:text-[#2563EB] transition">{article.title}</h4>
                      <p className="text-gray-400 text-sm">{article.description}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HelpArticle;