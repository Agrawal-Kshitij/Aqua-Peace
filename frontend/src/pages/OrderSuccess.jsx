import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (location.state?.orderData) {
      setOrderData(location.state.orderData);
      setIsLoading(false);
    } else {
      // Redirect to products if no order data
      navigate('/products');
    }
  }, [location, navigate]);

  if (isLoading || !orderData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const estimatedDelivery = new Date(orderData.createdAt);
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400 rounded-full opacity-20 animate-pulse"></div>
              <CheckCircle size={80} className="text-green-500 relative" />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Order Successfully Placed!
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your order. We're preparing it for dispatch.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Left Column */}
            <div>
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Order ID</p>
                <p className="text-2xl font-bold text-gray-900 break-words">
                  {orderData._id}
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Customer Name</p>
                <p className="text-lg font-semibold text-gray-900">
                  {orderData.customerName}
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                <p className="text-lg text-gray-900">{orderData.phoneNumber}</p>
              </div>

              {orderData.email && (
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-1">Email</p>
                  <p className="text-lg text-gray-900">{orderData.email}</p>
                </div>
              )}
            </div>

            {/* Right Column */}
            <div>
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                <p className="text-3xl font-bold text-green-600">
                  ₹{orderData.totalAmount}
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                <p className="text-lg font-semibold text-gray-900">
                  {orderData.paymentMethod}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Pay on delivery at your doorstep
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Estimated Delivery</p>
                <p className="text-lg font-semibold text-gray-900">
                  {estimatedDelivery.toLocaleDateString('en-IN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="border-t pt-8 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Delivery Address
            </h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-900 font-medium">{orderData.address}</p>
              <p className="text-gray-700">
                {orderData.city}, {orderData.state} - {orderData.pincode}
              </p>
              {orderData.landmark && (
                <p className="text-gray-600 text-sm mt-2">
                  Landmark: {orderData.landmark}
                </p>
              )}
            </div>
          </div>

          {/* Order Items */}
          <div className="border-t pt-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Order Items
            </h2>
            <div className="space-y-4">
              {orderData.items.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">
                      {item.productName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {item.bottleSize} • {item.bottlesPerBox} bottles/box •{' '}
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      ₹{item.subtotal}
                    </p>
                    <p className="text-sm text-gray-600">
                      ₹{item.pricePerBox} × {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">
            Order Status Timeline
          </h2>
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                <div className="h-3 w-3 bg-green-600 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Order Received</p>
                <p className="text-sm text-gray-600">
                  {new Date(orderData.createdAt).toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-100">
                <div className="h-3 w-3 bg-gray-400 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Confirmed</p>
                <p className="text-sm text-gray-600">Will be updated soon</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-100">
                <div className="h-3 w-3 bg-gray-400 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Out For Delivery</p>
                <p className="text-sm text-gray-600">Will be updated soon</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-100">
                <div className="h-3 w-3 bg-gray-400 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Delivered</p>
                <p className="text-sm text-gray-600">By {estimatedDelivery.toLocaleDateString('en-IN')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 flex-col sm:flex-row">
          <button
            onClick={() => navigate('/products')}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 rounded-lg transition duration-200"
          >
            Print Order
          </button>
        </div>

        {/* Information Box */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
          <p className="text-sm text-gray-700">
            A confirmation email will be sent to{' '}
            <span className="font-semibold">
              {orderData.email || 'your registered email'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
