import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Listings() {
  const { sharePrice, placeOrder, portfolio } = usePortfolio();
  const [orderType, setOrderType] = useState('buy');
  const [shares, setShares] = useState(1);
  const [priceType, setPriceType] = useState('market');
  const [limitPrice, setLimitPrice] = useState(sharePrice);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const effectivePrice = priceType === 'market' ? sharePrice : limitPrice;
  const totalCost = effectivePrice * shares;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage(null);
    setLoading(true);

    try {
      const result = await placeOrder(orderType, effectivePrice, shares);
      setMessage(
        `Successfully ${orderType === 'buy' ? 'purchased' : 'sold'} ${shares} share(s) at $${effectivePrice.toFixed(2)}`
      );
      setShares(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Share Listings</h1>
        <p className="text-gray-400 text-sm">
          SpaceX Common Equity (SPCE) — Current Price: ${sharePrice.toFixed(2)}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Trading Form */}
        <div className="md:col-span-2">
          <div className="card">
            <h2 className="font-semibold mb-4">Place Order</h2>

            <div className="flex space-x-2 mb-6">
              <button
                onClick={() => setOrderType('buy')}
                className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${
                  orderType === 'buy'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setOrderType('sell')}
                className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${
                  orderType === 'sell'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                Sell
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-900/30 border border-red-700/50 text-red-300 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}
              {message && (
                <div className="bg-green-900/30 border border-green-700/50 text-green-300 px-4 py-3 rounded-lg text-sm">
                  {message}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Order Type
                </label>
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={() => setPriceType('market')}
                    className={`flex-1 py-2 rounded-lg text-sm ${
                      priceType === 'market'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    Market
                  </button>
                  <button
                    type="button"
                    onClick={() => setPriceType('limit')}
                    className={`flex-1 py-2 rounded-lg text-sm ${
                      priceType === 'limit'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    Limit
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Number of Shares
                </label>
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={shares}
                  onChange={(e) => setShares(Math.max(1, parseInt(e.target.value) || 1))}
                  className="input-field w-full"
                />
              </div>

              {priceType === 'limit' && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Limit Price ($)
                  </label>
                  <input
                    type="number"
                    step={0.01}
                    min={0.01}
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(parseFloat(e.target.value) || 0)}
                    className="input-field w-full"
                  />
                </div>
              )}

              <div className="bg-gray-800/60 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Price per Share</span>
                  <span className="font-mono">${effectivePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Shares</span>
                  <span className="font-mono">{shares}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold border-t border-gray-700/50 pt-2">
                  <span>Estimated Total</span>
                  <span className="font-mono">${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-lg font-semibold text-white transition-colors ${
                  orderType === 'buy'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                } disabled:opacity-50`}
              >
                {loading
                  ? 'Processing...'
                  : `${orderType === 'buy' ? 'Buy' : 'Sell'} ${shares} Share${shares > 1 ? 's' : ''}`}
              </button>
            </form>
          </div>
        </div>

        {/* Account Summary */}
        <div>
          <div className="card mb-4">
            <h3 className="font-semibold mb-3">Your Account</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Cash Balance</span>
                <span className="font-mono">
                  ${(portfolio?.cashBalance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">SPCE Holdings</span>
                <span className="font-mono">{portfolio?.holdings[0]?.shares || 0} shares</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Current Price</span>
                <span className="font-mono">${sharePrice.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-3">Quick Tips</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>• Market orders execute at the current share price</li>
              <li>• Limit orders only execute at your specified price or better</li>
              <li>• Buying increases the share price slightly</li>
              <li>• Selling decreases the share price slightly</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}