import React, { useState } from 'react';

const PaymentModal = ({ event, ticketCount, onPaymentSuccess, onModalClose, bookingError }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const totalAmount = event.price * ticketCount;

  const handlePayment = async () => {
    setIsProcessing(true);
    // In a real application, you would integrate with Stripe/Razorpay here.
    // For this simulation, we'll just wait for 2 seconds to mimic processing.
    setTimeout(() => {
      onPaymentSuccess();
      // The parent component will handle closing the modal on success.
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Complete Your Payment</h2>
          <button onClick={onModalClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-md mb-6">
          <h3 className="font-bold text-lg">{event.title}</h3>
          <p className="text-gray-600">Number of Tickets: {ticketCount}</p>
          <p className="text-2xl font-bold text-indigo-600 mt-2">Total: ${totalAmount.toFixed(2)}</p>
        </div>
        
        {/* Mock Payment Form */}
        <div className="space-y-4">
          <div>
            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">Card Number</label>
            <input type="text" id="cardNumber" placeholder="1234 5678 9101 1121" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700">Expiry Date</label>
              <input type="text" id="expiryDate" placeholder="MM/YY" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
            </div>
            <div>
              <label htmlFor="cvv" className="block text-sm font-medium text-gray-700">CVV</label>
              <input type="text" id="cvv" placeholder="123" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
            </div>
          </div>
        </div>

        {bookingError && <p className="text-red-500 text-sm text-center mt-4">{bookingError}</p>}

        <div className="mt-8">
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 disabled:bg-gray-400"
          >
            {isProcessing ? 'Processing Payment...' : `Pay $${totalAmount.toFixed(2)} Now`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
