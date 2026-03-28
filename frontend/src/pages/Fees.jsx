import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { IndianRupee, CreditCard, Receipt, Clock } from 'lucide-react';

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [selectedFee, setSelectedFee] = useState(null);

  useEffect(() => {
    fetchFees();
  }, []);

  const fetchFees = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/fees');
      setFees(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!selectedFee || !paymentAmount) return;

    try {
      await axios.post(`http://localhost:5000/api/fees/${selectedFee.id}/pay`, {
        amount: Number(paymentAmount)
      });
      alert('Payment successful!');
      setSelectedFee(null);
      setPaymentAmount('');
      fetchFees();
    } catch (err) {
      alert('Payment failed');
    }
  };

  const StatusBadge = ({ status }) => {
    const colors = {
      PAID: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      PARTIAL: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
      PENDING: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
    };

    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${colors[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Fee Management</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Fees List */}
        <div className="lg:col-span-2 space-y-4">
          {fees.map(fee => (
            <div key={fee.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:shadow-md">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-xl">
                  <Receipt size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-lg">
                    {fee.student.firstName} {fee.student.lastName}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">ENR: {fee.student.enrollmentNo}</p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                <div className="flex gap-4 text-sm font-medium">
                  <div className="text-gray-600 dark:text-gray-300">
                    Total: <span className="text-gray-900 dark:text-white">₹{fee.amountTotal}</span>
                  </div>
                  <div className="text-gray-600 dark:text-gray-300">
                    Paid: <span className="text-green-600 dark:text-green-400">₹{fee.amountPaid}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto justify-between">
                  <StatusBadge status={fee.status} />
                  {fee.status !== 'PAID' && (
                    <button 
                      onClick={() => setSelectedFee(fee)}
                      className="text-sm text-brand-600 dark:text-brand-400 font-semibold hover:text-brand-700 hover:underline"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {fees.length === 0 && <p className="text-gray-500">No fee records found.</p>}
        </div>

        {/* Payment Panel */}
        {selectedFee ? (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-900 h-fit sticky top-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <CreditCard className="text-brand-500" />
              Process Payment
            </h3>
            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">Student</p>
              <p className="font-semibold text-gray-900 dark:text-white">{selectedFee.student.firstName} {selectedFee.student.lastName}</p>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-gray-500">Balance Due:</span>
                <span className="font-bold text-red-500">₹{selectedFee.amountTotal - selectedFee.amountPaid}</span>
              </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Payment Amount (₹)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <IndianRupee className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    type="number"
                    required
                    max={selectedFee.amountTotal - selectedFee.amountPaid}
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="pl-10 block w-full border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg py-2.5 focus:ring-brand-500 focus:border-brand-500 sm:text-sm text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setSelectedFee(null)} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 font-medium transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium shadow-sm transition-colors">
                  Confirm Pay
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 h-fit flex flex-col items-center justify-center text-center text-gray-500 dark:text-gray-400">
            <Clock className="h-12 w-12 mb-3 text-gray-400 opacity-50" />
            <p>Select a pending fee record to process payment</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Fees;
