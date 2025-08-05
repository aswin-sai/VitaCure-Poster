import React from 'react';
import { Check, Heart, Shield, Clock, DollarSign, Users, Phone, Globe, Star } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50 py-4 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Poster Container - A2 Format with better height management */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ aspectRatio: '420/594', height: 'auto', minHeight: '900px' }}>
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-cyan-500 to-teal-600 px-8 py-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-white/10 rounded-full p-3 mr-4 flex items-center justify-center">
                  <img 
                    src="/vitacurelogo.png" 
                    alt="VitaCure Logo" 
                    className="w-12 h-12 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling.style.display = 'block';
                    }}
                  />
                  <Heart className="w-12 h-12 text-white hidden" fill="currentColor" />
                </div>
                <h1 className="text-5xl font-bold text-white tracking-tight">VITACURE</h1>
              </div>
              <p className="text-cyan-100 font-medium text-xl">Home Healthcare Made Simple</p>
            </div>
          </div>

          {/* Main Headline */}
          <div className="px-8 py-6 text-center bg-gradient-to-r from-gray-700 to-gray-800 text-white relative">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold leading-tight mb-3">
                Why Pay More at Hospitals?
              </h2>
              <h3 className="text-xl font-semibold bg-cyan-500 rounded-full px-6 py-2 inline-block">
                Get Expert Care at Home!
              </h3>
            </div>
          </div>

          {/* Hero Image Section */}
          <div className="relative h-48">
            <div 
              className="w-full h-full bg-gradient-to-r from-cyan-100 to-teal-100 flex items-center justify-center"
              style={{
                backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.1), rgba(20, 184, 166, 0.1))`
              }}
            >
              <div className="text-center">
                <div className="bg-white/95 rounded-2xl p-6 backdrop-blur-sm shadow-xl border border-cyan-200">
                  <div className="flex justify-center mb-3">
                    <div className="bg-cyan-100 rounded-full p-4">
                      <Heart className="w-16 h-16 text-cyan-500" fill="currentColor" />
                    </div>
                  </div>
                  <p className="text-gray-800 font-bold text-xl mb-1">Professional Healthcare</p>
                  <p className="text-gray-600 text-lg">In the Comfort of Your Home</p>
                </div>
              </div>
            </div>
          </div>

          {/* Subheadline */}
          <div className="px-8 py-6 bg-gradient-to-r from-cyan-50 to-teal-50 text-center border-y border-cyan-200">
            <p className="text-xl text-gray-800 leading-relaxed">
              <span className="font-bold text-cyan-600 block mb-2 text-2xl">Hire Verified Nurses & Caretakers Near You</span>
              <span className="text-gray-600 text-lg">Comfort • Safety • Savings Guaranteed</span>
            </p>
          </div>

          {/* Service Highlights */}
          <div className="px-8 py-6 bg-white">
            <div className="text-center mb-6">
              <h4 className="text-2xl font-bold text-gray-800 mb-3">Our Promise to You</h4>
              <div className="flex justify-center mb-2">
                <div className="flex space-x-1">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-sm">Trusted by thousands of families across Warangal, Hanumakonda, Khazipet</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center space-x-3 bg-cyan-50 rounded-xl p-4 border-l-4 border-cyan-500 hover:shadow-md transition-shadow">
                <div className="bg-cyan-500 rounded-full p-3 flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="text-base font-semibold text-gray-800">Trained & Verified Nurses</span>
              </div>
              
              <div className="flex items-center space-x-3 bg-teal-50 rounded-xl p-4 border-l-4 border-teal-500 hover:shadow-md transition-shadow">
                <div className="bg-teal-500 rounded-full p-3 flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <span className="text-base font-semibold text-gray-800">24x7 Home Care Support</span>
              </div>
              
              <div className="flex items-center space-x-3 bg-cyan-50 rounded-xl p-4 border-l-4 border-cyan-500 hover:shadow-md transition-shadow">
                <div className="bg-cyan-500 rounded-full p-3 flex-shrink-0">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <span className="text-base font-semibold text-gray-800">Affordable & Transparent</span>
              </div>
              
              <div className="flex items-center space-x-3 bg-teal-50 rounded-xl p-4 border-l-4 border-teal-500 hover:shadow-md transition-shadow">
                <div className="bg-teal-500 rounded-full p-3 flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-base font-semibold text-gray-800">Specialized Care Services</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-4 text-center border border-cyan-200">
              <p className="text-gray-800 font-semibold text-lg mb-3">Our Specializations</p>
              <div className="flex flex-wrap justify-center gap-3">
                {['Post-Surgery', 'Elderly Care', 'Chronic Care', 'Recovery Support'].map((service) => (
                  <span key={service} className="bg-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="px-8 py-6 bg-gradient-to-r from-cyan-500 via-cyan-600 to-teal-600 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h4 className="text-2xl font-bold mb-4 text-center">Ready to Get Started?</h4>
              
              <div className="flex items-center justify-center space-x-6 mb-4">
                {/* QR Code */}
                <div className="bg-white rounded-xl p-3 shadow-lg flex-shrink-0">
                  <img 
                    src="https://chart.googleapis.com/chart?chs=80x80&cht=qr&chl=https%3A//www.vitacure.org.in"
                    alt="QR Code for VitaCure Website"
                    className="w-20 h-20 rounded mb-2"
                    onError={(e) => {
                      // Try alternative QR service
                      e.currentTarget.src = `https://quickchart.io/qr?text=https://www.vitacure.org.in&size=80`;
                      e.currentTarget.onerror = () => {
                        // Final fallback to placeholder
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling.style.display = 'flex';
                      };
                    }}
                  />
                  <div className="w-20 h-20 bg-gray-900 rounded flex items-center justify-center text-white text-xs font-bold mb-2 hidden">
                    <div className="text-center">
                      <div className="text-xs mb-1">QR CODE</div>
                      <div className="text-[8px] leading-tight">vitacure.org.in</div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 text-center font-bold">Scan to Visit</p>
                </div>
                
                {/* Contact Info */}
                <div className="space-y-2 flex-shrink-0">
                  <div className="flex items-center bg-white/15 rounded-lg px-4 py-2 backdrop-blur-sm">
                    <Globe className="w-4 h-4 mr-3 flex-shrink-0" />
                    <span className="font-semibold text-base">www.vitacure.org.in</span>
                  </div>
                  <div className="flex items-center bg-white/15 rounded-lg px-4 py-2 backdrop-blur-sm">
                    <Phone className="w-4 h-4 mr-3 flex-shrink-0" />
                    <span className="font-semibold text-base">+91-XXXXXXXXXX</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/30 pt-3 text-center">
                <p className="font-semibold text-base mb-2">Available in Major Indian Cities</p>
                <div className="flex justify-center flex-wrap gap-2 text-sm">
                  <span className="bg-white/20 px-3 py-1 rounded-full">Licensed</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">Insured</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">10,000+ Happy Families</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;