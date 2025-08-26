import React, { useState, useEffect } from 'react';
import { Clock, Zap, Shield } from 'lucide-react';

const CTASection = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime.seconds > 0) {
          return { ...prevTime, seconds: prevTime.seconds - 1 };
        } else if (prevTime.minutes > 0) {
          return { ...prevTime, minutes: prevTime.minutes - 1, seconds: 59 };
        } else if (prevTime.hours > 0) {
          return { hours: prevTime.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-red-500 to-purple-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <h2 className="text-5xl font-bold mb-4">
            ⚡ FLASH SALE ENDING SOON! ⚡
          </h2>
          <p className="text-2xl mb-6">
            Don't Miss Out - 50% OFF Limited Time Only!
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="flex justify-center space-x-4 mb-12">
          <div className="bg-white/20 backdrop-blur rounded-lg p-4 min-w-[80px]">
            <div className="text-3xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
            <div className="text-sm">HOURS</div>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-lg p-4 min-w-[80px]">
            <div className="text-3xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
            <div className="text-sm">MINS</div>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-lg p-4 min-w-[80px]">
            <div className="text-3xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
            <div className="text-sm">SECS</div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-3xl p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center justify-center space-x-2">
              <Zap className="h-6 w-6" />
              <span className="font-semibold">Instant Digital Delivery</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Shield className="h-6 w-6" />
              <span className="font-semibold">30-Day Guarantee</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Clock className="h-6 w-6" />
              <span className="font-semibold">Limited Stock Available</span>
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="text-6xl font-bold mb-2">$199</div>
            <div className="text-2xl text-gray-200 line-through mb-2">$399</div>
            <div className="text-2xl font-bold text-yellow-300">Save $200 Today!</div>
          </div>

          <button className="bg-white text-purple-600 px-12 py-6 rounded-full font-bold text-2xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl mb-4">
            🚀 CLAIM YOUR 50% DISCOUNT NOW
          </button>
          
          <p className="text-sm text-gray-200">
            ✅ Free worldwide shipping • ✅ Secure checkout • ✅ 24/7 support
          </p>
        </div>

        <div className="text-center">
          <p className="text-lg mb-4">⚠️ Warning: Only 47 units left at this price!</p>
          <div className="bg-yellow-400 text-black px-6 py-2 rounded-full font-bold inline-block animate-pulse">
            ALMOST SOLD OUT!
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;