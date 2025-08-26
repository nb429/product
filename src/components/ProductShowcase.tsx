import React from 'react';
import { Heart, Activity, Wifi, Battery } from 'lucide-react';

const ProductShowcase = () => {
  const features = [
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Health Monitoring",
      description: "24/7 heart rate, sleep, and stress tracking with medical-grade accuracy"
    },
    {
      icon: <Activity className="h-8 w-8 text-green-500" />,
      title: "Fitness Tracking",
      description: "100+ workout modes with GPS tracking and real-time coaching"
    },
    {
      icon: <Wifi className="h-8 w-8 text-blue-500" />,
      title: "Smart Connectivity",
      description: "Stay connected with calls, messages, and notifications on your wrist"
    },
    {
      icon: <Battery className="h-8 w-8 text-yellow-500" />,
      title: "7-Day Battery",
      description: "Extended battery life with fast charging technology"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our Smart Watch?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Packed with cutting-edge features that make it the perfect companion for your active lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Smart Watch Features" 
              className="w-full h-96 object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-3xl"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-full font-bold text-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl">
            Order Now - Limited Stock
          </button>
          <p className="text-sm text-gray-500 mt-3">⚡ Free shipping worldwide • 30-day money-back guarantee</p>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;