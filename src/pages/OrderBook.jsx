import { usePortfolio } from '../context/PortfolioContext';

export default function OrderBook() {
  const { orderBook, sharePrice } = usePortfolio();

  const spread =
    orderBook.asks.length > 0 && orderBook.bids.length > 0
      ? orderBook.asks[0].price - orderBook.bids[0].price
      : 0;
  const spreadPercent = sharePrice > 0 ? (spread / sharePrice) * 100 : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Order Book</h1>
        <p className="text-gray-400 text-sm">
          Live simulated order book for SpaceX Common Equity (SPCE)
        </p>
      </div>

      {/* Market Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Last Price</p>
          <p className="text-xl font-bold">${sharePrice.toFixed(2)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Spread</p>
          <p className="text-xl font-bold">${spread.toFixed(2)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Spread %</p>
          <p className="text-xl font-bold">{spreadPercent.toFixed(3)}%</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-400 mb-1">Total Orders</p>
          <p className="text-xl font-bold">{orderBook.bids.length + orderBook.asks.length}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Bids */}
        <div className="card">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            Bids (Buy Orders)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-400 border-b border-gray-700/50">
                  <th className="text-left py-2 pr-4">Price</th>
                  <th className="text-right py-2 pr-4">Shares</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {orderBook.bids.map((bid, i) => (
                  <tr key={i} className="border-b border-gray-800/30 hover:bg-gray-800/30 transition-colors">
                    <td className="py-2.5 pr-4 font-mono text-green-400">
                      ${bid.price.toFixed(2)}
                    </td>
                    <td className="text-right py-2.5 pr-4 font-mono">
                      {bid.shares.toLocaleString()}
                    </td>
                    <td className="text-right py-2.5 font-mono">
                      ${bid.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
                {orderBook.bids.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center py-8 text-gray-500">
                      No bids currently
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Asks */}
        <div className="card">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            Asks (Sell Orders)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-400 border-b border-gray-700/50">
                  <th className="text-left py-2 pr-4">Price</th>
                  <th className="text-right py-2 pr-4">Shares</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {orderBook.asks.map((ask, i) => (
                  <tr key={i} className="border-b border-gray-800/30 hover:bg-gray-800/30 transition-colors">
                    <td className="py-2.5 pr-4 font-mono text-red-400">
                      ${ask.price.toFixed(2)}
                    </td>
                    <td className="text-right py-2.5 pr-4 font-mono">
                      {ask.shares.toLocaleString()}
                    </td>
                    <td className="text-right py-2.5 font-mono">
                      ${ask.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
                {orderBook.asks.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center py-8 text-gray-500">
                      No asks currently
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Depth Visualization */}
      <div className="card mt-6">
        <h2 className="font-semibold mb-4">Order Book Depth</h2>
        <div className="relative h-48">
          <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
            {/* Bid depth */}
            <polygon
              fill="rgba(34,197,94,0.2)"
              stroke="rgba(34,197,94,0.6)"
              strokeWidth="0.5"
              points={orderBook.bids
                .map((b, i) => `${(i / Math.max(orderBook.bids.length - 1, 1)) * 50},${100 - (b.shares / Math.max(...orderBook.bids.map((x) => x.shares), 1)) * 80}`)
                .join(' ') + ' 50,100 0,100'}
            />
            {/* Ask depth */}
            <polygon
              fill="rgba(239,68,68,0.2)"
              stroke="rgba(239,68,68,0.6)"
              strokeWidth="0.5"
              points={orderBook.asks
                .map((a, i) => `${50 + (i / Math.max(orderBook.asks.length - 1, 1)) * 50},${100 - (a.shares / Math.max(...orderBook.asks.map((x) => x.shares), 1)) * 80}`)
                .join(' ') + ' 100,100 50,100'}
            />
            {/* Midline */}
            <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" strokeDasharray="2,2" />
          </svg>
        </div>
      </div>
    </div>
  );
}