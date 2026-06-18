import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const PRESET_AMOUNTS = [1000, 5000, 10000, 25000, 50000];

export default function Payment() {
  const { depositFunds, withdrawFunds, portfolio } = usePortfolio();
  const [mode, setMode] = useState('deposit');
  const [amount, setAmount] = useState(10000);
  const [customAmount, setCustomAmount] = useState('');
  const [step, setStep] = useState('form'); // form, processing, success
  const [error, setError] = useState('');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('123');

  const effectiveAmount = customAmount ? parseFloat(customAmount) : amount;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!effectiveAmount || effectiveAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setError('');
    setStep('processing');

    try {
      if (mode === 'deposit') {
        await depositFunds(effectiveAmount);
      } else {
        await withdrawFunds(effectiveAmount);
      }
      setStep('success');
      setTimeout(() => setStep('form'), 3000);
    } catch (err) {
      setError(err.message);
      setStep('form');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          {mode === 'deposit' ? 'Deposit Funds' : 'Withdraw Funds'}
        </h1>
        <p className="text-gray-400 text-sm">
          Simulated payment gateway — no real money involved
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-6">
        {/* Main Payment Form */}
        <div className="md:col-span-3">
          <div className="card">
            {step === 'processing' && (
              <div className="py-16 text-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Processing Payment</h3>
                <p className="text-gray-400">
                  {mode === 'deposit' ? 'Depositing' : 'Withdrawing'} ${effectiveAmount.toLocaleString()}...
                </p>
              </div>
            )}

            {step === 'success' && (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-green-900/40 border border-green-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-green-400">
                  {mode === 'deposit' ? 'Deposit Successful!' : 'Withdrawal Successful!'}
                </h3>
                <p className="text-gray-400">
                  ${effectiveAmount.toLocaleString()} has been{' '}
                  {mode === 'deposit' ? 'added to your account' : 'withdrawn from your account'}.
                </p>
              </div>
            )}

            {step === 'form' && (
              <>
                <div className="flex space-x-2 mb-6">
                  <button
                    onClick={() => setMode('deposit')}
                    className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${
                      mode === 'deposit'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    Deposit
                  </button>
                  <button
                    onClick={() => setMode('withdraw')}
                    className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${
                      mode === 'withdraw'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    Withdraw
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="bg-red-900/30 border border-red-700/50 text-red-300 px-4 py-3 rounded-lg text-sm">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Quick Select Amount
                    </label>
                    <div className="grid grid-cols-5 gap-2 mb-4">
                      {PRESET_AMOUNTS.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => { setAmount(amt); setCustomAmount(''); }}
                          className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                            amount === amt && !customAmount
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-800 text-gray-400 hover:text-white'
                          }`}
                        >
                          ${(amt / 1000).toFixed(0)}k
                        </button>
                      ))}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">
                        Custom Amount
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={customAmount}
                        onChange={(e) => { setCustomAmount(e.target.value); setAmount(0); }}
                        className="input-field w-full"
                        placeholder="Enter custom amount"
                      />
                    </div>
                  </div>

                  {/* Mock Stripe Checkout Style */}
                  <div className="bg-gray-800/60 rounded-lg p-4 space-y-4 border border-gray-700/50">
                    <h3 className="text-sm font-semibold text-gray-300">Mock Payment Details</h3>
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="input-field w-full text-sm"
                        placeholder="4242 4242 4242 4242"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Expiry</label>
                        <input
                          type="text"
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          className="input-field w-full text-sm"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">CVC</label>
                        <input
                          type="text"
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          className="input-field w-full text-sm"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-800/60 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Amount</span>
                      <span className="font-mono font-semibold">
                        ${effectiveAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    {mode === 'deposit' && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">New Balance</span>
                        <span className="font-mono">
                          ${((portfolio?.cashBalance || 0) + effectiveAmount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    )}
                  </div>

                  <button type="submit" className="btn-primary w-full py-3">
                    {mode === 'deposit' ? 'Deposit Funds' : 'Withdraw Funds'} — ${effectiveAmount.toLocaleString()}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-2">
          <div className="card mb-4">
            <h3 className="font-semibold mb-3">Current Balance</h3>
            <p className="text-2xl font-bold mb-1">
              ${(portfolio?.cashBalance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-sm text-gray-400">Available for trading</p>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-3">About Mock Payments</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>• This is a simulated payment gateway</li>
              <li>• No real payment is processed</li>
              <li>• Use any mock card details — they will be accepted</li>
              <li>• Deposits add funds to your simulated cash balance</li>
              <li>• Withdrawals deduct from your simulated cash balance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}