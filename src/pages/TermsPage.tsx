import React from 'react';
import { Shield, FileText, Users, Gavel } from 'lucide-react';

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms & Conditions</h1>
          <p className="text-xl text-gray-600">
            Last updated: January 2025
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center">
              <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold">Clear Terms</h3>
            </div>
            <div className="text-center">
              <Shield className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold">Your Protection</h3>
            </div>
            <div className="text-center">
              <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold">Fair Usage</h3>
            </div>
            <div className="text-center">
              <Gavel className="h-8 w-8 text-red-600 mx-auto mb-2" />
              <h3 className="font-semibold">Legal Rights</h3>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              By accessing and using ProductHub's services, you accept and agree to be bound by the terms and provision of this agreement.
              If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Product Information</h2>
            <div className="space-y-4 text-gray-600">
              <p>We strive to provide accurate product descriptions and images. However:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Product colors may vary slightly due to monitor settings</li>
                <li>Features and specifications are subject to manufacturer updates</li>
                <li>We reserve the right to correct any errors in product information</li>
                <li>Availability is subject to stock levels and may change without notice</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Orders and Payment</h2>
            <div className="space-y-4 text-gray-600">
              <p>When you place an order:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>You will receive an order confirmation email</li>
                <li>Payment is processed securely through our payment partners</li>
                <li>We reserve the right to refuse or cancel orders in certain circumstances</li>
                <li>Prices are subject to change without prior notice</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Shipping and Delivery</h2>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Our Shipping Promise:</h3>
              <ul className="list-disc list-inside space-y-2 text-blue-800">
                <li>Free worldwide shipping on all orders</li>
                <li>Processing time: 1-2 business days</li>
                <li>Delivery time: 5-10 business days worldwide</li>
                <li>Tracking information provided for all shipments</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Return and Refund Policy</h2>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">30-Day Money-Back Guarantee:</h3>
              <ul className="list-disc list-inside space-y-2 text-green-800">
                <li>Return within 30 days of delivery for full refund</li>
                <li>Items must be in original condition and packaging</li>
                <li>Return shipping costs covered by us</li>
                <li>Refunds processed within 5-7 business days</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Warranty</h2>
            <p className="text-gray-600 leading-relaxed">
              All products come with manufacturer warranty. We provide additional support and will facilitate warranty claims.
              Warranty coverage varies by product - please refer to individual product pages for specific warranty terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-600 leading-relaxed">
              ProductHub shall not be liable for any indirect, incidental, special, consequential, or punitive damages,
              or any loss of profits or revenues, whether incurred directly or indirectly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Contact Information</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-600 mb-4">
                If you have any questions about these Terms & Conditions, please contact us:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> legal@producthub.com</p>
                <p><strong>Phone:</strong> 1-800-PRODUCT</p>
                <p><strong>Address:</strong> Available upon request</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;