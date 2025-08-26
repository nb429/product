import React from 'react';
import { Check } from 'lucide-react';

const FeaturesSection = () => {
  const comparisonFeatures = [
    "Advanced Health Monitoring",
    "7-Day Battery Life",
    "Waterproof Design (IP68)",
    "GPS Tracking",
    "Smart Notifications",
    "100+ Workout Modes",
    "Sleep Analysis",
    "Stress Management",
    "Music Control",
    "Weather Updates"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Compare with Other Brands
          </h2>
          <p className="text-xl text-gray-600">
            See why our smartwatch outperforms the competition
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Feature Column */}
            <div className="bg-gray-50 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-8 text-center">Features</h3>
              <div className="space-y-6">
                {comparisonFeatures.map((feature, index) => (
                  <div key={index} className="text-gray-700 font-medium py-2">
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Competitor Column */}
            <div className="p-8 border-r border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Other Brands</h3>
              <div className="text-center mb-8">
                <span className="text-3xl font-bold text-gray-900">$399+</span>
              </div>
              <div className="space-y-6">
                {comparisonFeatures.map((_, index) => (
                  <div key={index} className="py-2 text-center">
                    {index < 5 ? (
                      <Check className="h-5 w-5 text-gray-400 mx-auto" />
                    ) : (
                      <span className="text-red-500 font-bold">✗</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Our Product Column */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-8">
              <h3 className="text-xl font-bold mb-4 text-center">Our Smart Watch</h3>
              <div className="text-center mb-8">
                <span className="text-3xl font-bold">$199</span>
                <div className="bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold mt-2 inline-block">
                  50% OFF TODAY
                </div>
              </div>
              <div className="space-y-6">
                {comparisonFeatures.map((_, index) => (
                  <div key={index} className="py-2 text-center">
                    <Check className="h-6 w-6 text-green-300 mx-auto" />
                  </div>
                ))}
              </div>
              <button className="w-full bg-white text-purple-600 font-bold py-3 rounded-full mt-8 hover:bg-gray-100 transition-colors">
                Choose This Deal
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;