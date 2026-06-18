import { useState, useMemo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';

const NEWS_EVENTS = [
  { title: 'Starship Test Flight Successful', impact: 12, description: 'SpaceX completes successful orbital test flight, boosting investor confidence.' },
  { title: 'Starlink Reaches 5M Subscribers', impact: 8, description: 'Starlink broadband service hits major milestone ahead of projections.' },
  { title: 'Regulatory Delay on Launch License', impact: -10, description: 'FAA delays key launch license, impacting near-term revenue expectations.' },
  { title: 'New Funding Round Announced', impact: 6, description: 'SpaceX closes new funding round at elevated valuation.' },
  { title: 'Mars Mission Timeline Accelerated', impact: 15, description: 'SpaceX announces accelerated timeline for first crewed Mars mission.' },
  { title: 'Supply Chain Disruption Warning', impact: -7, description: 'Key supplier reports production delays affecting Starship components.' },
  { title: 'Competitor Launch Success', impact: -5, description: 'Competitor successfully launches heavy-lift vehicle, increasing market pressure.' },
  { title: 'DOD Contract Secured', impact: 9, description: 'SpaceX secures major Department of Defense launch contract.' },
];

export default function Admin() {
  const { sharePrice, updateSharePrice, portfolio, orderBook, clearPortfolio } = usePortfolio();
  const { user } = useAuth();
  const [customPrice, setCustomPrice] = useState(sharePrice);
  const [newsMessage, setNewsMessage] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const allTransactions = useMemo(
    () => (portfolio?.transactions || []).slice().reverse(),
    [portfolio]
  );

  const handlePriceUpdate = () => {
    if (customPrice > 0) {
      updateSharePrice(customPrice);
      setNewsMessage({ type: 'info', text: `Share price updated to $${customPrice.toFixed(2)}` });
      setTimeout(() => setNewsMessage(null), 3000);
    }
  };

  const handleNewsEvent = (event) => {
    const newPrice = Math.max(50, Math.min(500, sharePrice + event.impact));
    updateSharePrice(newPrice);
    setSelectedEvent(event);
    setNewsMessage({
      type: 'success',
      text: `Event triggered: "${event.title}" — Price moved $${event.impact > 0 ? '+' : ''}${event.impact} to $${newPrice.toFixed(2)}`,
    });
    setTimeout(() => setNewsMessage(null), 4000);
  };

  const handleReset = () => {
    if (confirm('Reset all portfolio data? This cannot be undone.')) {
      clearPortfolio();
      setCustomPrice(188.75);
      setNewsMessage({ type: 'info', text: 'Portfolio has been reset to defaults.' });
      setTimeout(() => setNewsMessage(null), 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <p className="text-gray-400 text-sm">
          Manage simulated market conditions and review system activity
        </p>
      </div>

      {user?.role !== 'admin' && (
        <div className="bg-red-900/30 border border-red-700/50 text-red-300 px-4 py-3 rounded-lg mb-6">
          Admin access required. You are logged in as an investor.
        </div>
      )}

      {newsMessage && (
        <div className={`mb-6 px-4 py-3 rounded-lg text-sm ${
          newsMessage.type === 'success'
            ? 'bg-green-900/30 border border-green-700/50 text-green-300'
            : 'bg-blue-900/30 border border-blue-700/50 text-blue-300'
        }`}>
          {newsMessage.text}
        </div>
      )}

      {/* Market Controls */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Price Control */}
        <div className="card">
          <h2 className="font-semibold mb-4">Price Controls</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Current Share Price: <span className="text-white font-mono">${sharePrice.toFixed(2)}</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step={0.01}
                  value={customPrice}
                  onChange={(e) => setCustomPrice(parseFloat(e.target.value) || 0)}
                  className="input-field flex-1"
                />
                <button onClick={handlePriceUpdate} className="btn-primary">
                  Set Price
                </button>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Manually set the share price to any value. Trades will still impact the price.
            </div>
          </div>
        </div>

        {/* News Events */}
        <div className="card">
          <h2 className="font-semibold mb-4">Trigger News Event</h2>
          <p className="text-sm text-gray-400 mb-3">
            Click an event to simulate news that impacts the share price.
          </p>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {NEWS_EVENTS.map((event) => (
              <button
                key={event.title}
                onClick={() => handleNewsEvent(event)}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  selectedEvent?.title === event.title
                    ? 'border-blue-600 bg-blue-900/20'
                    : 'border-gray-700/50 bg-gray-800/40 hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{event.title}</span>
                  <span className={`text-sm font-mono font-semibold ${
                    event.impact > 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {event.impact > 0 ? '+' : ''}{event.impact}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{event.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Market Overview */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Share Price</p>
          <p className="text-2xl font-bold">${sharePrice.toFixed(2)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Market Cap (Simulated)</p>
          <p className="text-2xl font-bold">
            ${(sharePrice * 500000).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Total Users (Simulated)</p>
          <p className="text-2xl font-bold">12,847</p>
        </div>
      </div>

      {/* All Transactions */}
      <div className="card mb-6">
        <h2 className="font-semibold mb-4">System Transactions ({allTransactions.length})</h2>
        {allTransactions.length > 0 ? (
          <div className="overflow-x-auto max-h-80 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-gray-800">
                <tr className="text-gray-400 border-b border-gray-700/50">
                  <th className="text-left py-2 pr-4">ID</th>
                  <th className="text-left py-2 pr-4">Type</th>
                  <th className="text-right py-2 pr-4">Shares</th>
                  <th className="text-right py-2 pr-4">Price</th>
                  <th className="text-right py-2 pr-4">Total</th>
                  <th className="text-right py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {allTransactions.map((t) => (
                  <tr key={t.id} className="border-b border-gray-800/30">
                    <td className="py-2 pr-4 font-mono text-xs text-gray-500">
                      #{t.id.toString().slice(-6)}
                    </td>
                    <td className="py-2 pr-4">
                      <span className={`badge ${
                        t.type === 'buy' || t.type === 'deposit' ? 'badge-green' :
                        t.type === 'sell' || t.type === 'withdrawal' ? 'badge-red' : 'badge-blue'
                      }`}>
                        {t.type}
                      </span>
                    </td>
                    <td className="text-right py-2 pr-4 font-mono">
                      {t.shares || '—'}
                    </td>
                    <td className="text-right py-2 pr-4 font-mono">
                      {t.price ? `$${t.price.toFixed(2)}` : '—'}
                    </td>
                    <td className="text-right py-2 pr-4 font-mono">
                      ${t.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="text-right py-2">
                      <span className="badge-green text-xs">{t.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No system transactions yet.
          </div>
        )}
      </div>

      {/* Danger Zone */}
      <div className="card border-red-800/50">
        <h2 className="font-semibold mb-4 text-red-400">Danger Zone</h2>
        <p className="text-sm text-gray-400 mb-4">
          Reset all portfolio data, transactions, and share price to initial defaults.
        </p>
        <button onClick={handleReset} className="btn-danger">
          Reset All Portfolio Data
        </button>
      </div>
    </div>
  );
}