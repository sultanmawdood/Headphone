import React, { useState } from 'react';
import { X, Minimize, Package, Headphones, MessageCircle, Send, Plus, Smile } from 'lucide-react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isChatActive, setIsChatActive] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: "Hi there! I'm Sarah. I see you're looking at the Reference Series open-back headphones.",
      time: '2:45 PM'
    },
    {
      sender: 'agent',
      text: "Do you have any specific questions about the frequency response or amp requirements for these drivers? I'm happy to help you find the right setup.",
      time: '2:45 PM'
    }
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { sender: 'user', text: message, time: 'Just now' }]);
      setMessage('');
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 bg-[#FACC15] text-black w-16 h-16 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center z-50"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      )}

      {/* Need Help Label */}
      {!isOpen && (
        <div className="fixed bottom-8 right-28 bg-[#1a1a1a] border border-[#FACC15] text-white px-4 py-2 rounded-full shadow-lg z-50">
          <span className="text-sm font-semibold">Need help?</span>
        </div>
      )}

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-8 right-8 w-96 bg-[#0a0a0a]/95 backdrop-blur-xl border border-[#2a2a2a] rounded-2xl shadow-2xl z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] border-b border-[#2a2a2a] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FACC15] rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-black" />
              </div>
              <div>
                <h3 className="text-white font-bold">Audio Expert Live</h3>
                {isChatActive && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-400 text-xs">Active Now</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="text-gray-400 hover:text-white transition">
                <Minimize className="w-5 h-5" />
              </button>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          {!isChatActive ? (
            /* Pre-session State */
            <div className="p-6">
              <h2 className="text-white text-xl font-bold mb-2">Hi there! Looking for the perfect sound?</h2>
              <p className="text-gray-400 mb-6">Our audio engineers are ready to help you find your next upgrade.</p>

              <div className="mb-6">
                <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">QUICK ACTIONS</p>
                <div className="space-y-2">
                  <button className="w-full bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#FACC15] text-white p-4 rounded-lg transition flex items-center gap-3 text-left">
                    <Package className="w-5 h-5 text-[#FACC15]" />
                    <span>Track my order</span>
                  </button>
                  <button className="w-full bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#FACC15] text-white p-4 rounded-lg transition flex items-center gap-3 text-left">
                    <Headphones className="w-5 h-5 text-[#FACC15]" />
                    <span>Product troubleshooting</span>
                  </button>
                  <button className="w-full bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#FACC15] text-white p-4 rounded-lg transition flex items-center gap-3 text-left">
                    <MessageCircle className="w-5 h-5 text-[#FACC15]" />
                    <span>Speak to an agent</span>
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">START A CONVERSATION</p>
                <label className="text-white text-sm mb-2 block">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FACC15]"
                />
              </div>

              <button
                onClick={() => setIsChatActive(true)}
                className="w-full bg-[#FACC15] text-black py-4 rounded-lg font-bold hover:bg-[#fcd34d] transition flex items-center justify-center gap-2"
              >
                Begin Session
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <p className="text-gray-500 text-xs text-center mt-4">Avg. response time: &lt; 2 minutes</p>
            </div>
          ) : (
            /* Active Chat State */
            <>
              {/* Agent Info */}
              <div className="bg-[#1a1a1a] border-b border-[#2a2a2a] p-4 flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                  alt="Agent"
                  className="w-10 h-10 rounded-full border-2 border-[#FACC15]"
                />
                <div>
                  <h4 className="text-white font-bold">Audio Expert Sarah</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-400 text-xs">Active Now</span>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="h-80 overflow-y-auto p-4 space-y-4">
                <p className="text-center text-gray-500 text-xs">TODAY 2:45 PM</p>
                
                {messages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.sender === 'agent' && (
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                        alt="Agent"
                        className="w-8 h-8 rounded-full mr-2"
                      />
                    )}
                    <div className={`max-w-[75%] ${msg.sender === 'user' ? 'bg-[#2563EB]' : 'bg-[#1a1a1a]'} rounded-2xl p-4`}>
                      <p className="text-white text-sm">{msg.text}</p>
                      <p className="text-gray-400 text-xs mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}

                {messages[messages.length - 1]?.sender === 'agent' && (
                  <p className="text-gray-500 text-xs">Delivered</p>
                )}
              </div>

              {/* Input */}
              <div className="border-t border-[#2a2a2a] p-4">
                <div className="flex items-center gap-2">
                  <button className="text-gray-400 hover:text-white transition">
                    <Plus className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FACC15]"
                  />
                  <button className="text-gray-400 hover:text-white transition">
                    <Smile className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleSendMessage}
                    className="bg-[#2563EB] text-white p-3 rounded-lg hover:bg-blue-700 transition"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-gray-500 text-xs text-center mt-2">🔒 Sonic Aura Secure Concierge</p>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default ChatWidget;