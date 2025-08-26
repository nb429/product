import React from 'react';
import { Star, Shield, Truck, Award } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
                <span className="ml-2 text-sm text-gray-600 font-medium">
                  4.9/5 from 10,000+ reviews
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Revolutionary 
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Smart Watch </span>
                That Changes Everything
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Experience the future of wearable technology with our premium smartwatch. 
                Advanced health monitoring, seamless connectivity, and stunning design in one device.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl">
                Get Yours Now - 50% OFF
              </button>
              
              <div className="flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-900">$199</span>
                <span className="text-lg text-gray-500 line-through ml-2">$399</span>
                <span className="bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold ml-3">
                  50% OFF
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">30-Day Guarantee</p>
              </div>
              <div className="text-center">
                <Truck className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">Free Shipping</p>
              </div>
              <div className="text-center">
                <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">Premium Quality</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Smart Watch Product" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
            
            <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm animate-pulse">
              LIMITED TIME!
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm">
              ✓ In Stock
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;