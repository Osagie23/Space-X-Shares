import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { portfolio, sharePrice, priceHistory, portfolioValue, totalShares } = usePortfolio();

  const recentTrades = useMemo(
    () => (portfolio?.transactions || []).slice(-10).reverse(),
    [portfolio]
  );

  const chartPoints = useMemo(() => {
    if (!priceHistory.length) return [];
    return priceHistory.map((p, i) => ({
      x: i,
      y: p.price,
      timestamp: p.timestamp,
    }));
  }, [priceHistory]);

  const minPrice = useMemo(
    () => Math.min(...chartPoints.map((p) => p.y), 0),
    [chartPoints]
  );
  const maxPrice = useMemo(
    () => Math.max(...chartPoints.map((p) => p.y), 1),
    [chartPoints]
  );
  const range = maxPrice - minPrice || 1;

  const gainLoss =
    totalShares > 0
      ? (sharePrice - portfolio.holdings[0].avgPrice) * totalShares
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-gray-400 text-sm">Your simulated trading dashboard</p>
        </div>
        <Link to="/payment" className="btn-primary flex items-center gap-2">
          <span>+</span> Deposit Funds
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Portfolio Value</p>
          <p className="text-2xl font-bold">${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Cash Balance</p>
          <p className="text-2xl font-bold">${(portfolio?.cashBalance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">SPCE Shares</p>
          <p className="text-2xl font-bold">{totalShares}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Share Price</p>
          <p className="text-2xl font-bold">${sharePrice.toFixed(2)}</p>
        </div>
      </div>

      {/* Gain/Loss & Position */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h2 className="font-semibold mb-4">Current Position</h2>
          {totalShares > 0 ? (
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-700/50">
                <span className="text-gray-400">Shares Held</span>
                <span className="font-mono">{totalShares}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-700/50">
                <span className="text-gray-400">Avg. Cost Basis</span>
                <span className="font-mono">${portfolio.holdings[0].avgPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-700/50">
                <span className="text-gray-400">Current Value</span>
                <span className="font-mono">${(totalShares * sharePrice).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-400">Unrealized P&L</span>
                <span className={`font-mono font-semibold ${gainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {gainLoss >= 0 ? '+' : ''}${gainLoss.toFixed(2)}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-3">No shares held yet</p>
              <Link to="/listings" className="text-blue-400 hover:text-blue-300 text-sm">
                Browse Listings →
              </Link>
            </div>
          )}
        </div>

        {/* Mini Price Chart */}
        <div className="card">
          <h2 className="font-semibold mb-4">Price History (30 days)</h2>
          {chartPoints.length > 1 ? (
            <div className="relative h-48">
              <svg viewBox={`0 0 ${chartPoints.length - 1} 100`} className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline
                  fill="url(#chartGrad)"
                  points={chartPoints.map((p) => `${p.x},${100 - ((p.y - minPrice) / range) * 100}`).join(' ') + ` ${chartPoints.length - 1},100 0,100`}
                />
                <polyline
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  points={chartPoints.map((p) => `${p.x},${100 - ((p.y - minPrice) / range) * 100}`).join(' ')}
                />
              </svg>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-500 text-sm">
              Loading chart data...
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <h2 className="font-semibold mb-4">Recent Transactions</h2>
        {recentTrades.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-400 border-b border-gray-700/50">
                  <th className="text-left py-2 pr-4">Type</th>
                  <th className="text-right py-2 pr-4">Shares</th>
                  <th className="text-right py-2 pr-4">Price</th>
                  <th className="text-right py-2 pr-4">Total</th>
                  <th className="text-right py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTrades.map((t) => (
                  <tr key={t.id} className="border-b border-gray-800/50">
                    <td className="py-3 pr-4">
                      <span className={`badge ${t.type === 'buy' || t.type === 'deposit' ? 'badge-green' : t.type === 'sell' || t.type === 'withdrawal' ? 'badge-red' : 'badge-blue'}`}>
                        {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                      </span>
                    </td>
                    <td className="text-right py-3 pr-4 font-mono">
                      {t.type === 'buy' || t.type === 'sell' ? t.shares : '—'}
                    </td>
                    <td className="text-right py-3 pr-4 font-mono">
                      {t.type === 'buy' || t.type === 'sell' ? `$${t.price.toFixed(2)}` : '—'}
                    </td>
                    <td className="text-right py-3 pr-4 font-mono">
                      ${t.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="text-right py-3">
                      <span className="badge-green text-xs">{t.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No transactions yet. Start trading!</p>
          </div>
        )}
      </div>
    </div>
  );
}