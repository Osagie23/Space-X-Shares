import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-gray-950 to-purple-900/20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-900/40 border border-blue-700/50 text-blue-300 text-sm mb-6">
              🚀 Educational Trading Simulator
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Trade Simulated{' '}
              <span className="text-gradient">SpaceX Shares</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Experience private equity secondary market trading with zero risk.
              Learn the mechanics of simulated share listings, order books, and
              portfolio management — all in a high-fidelity demo environment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn-primary text-lg px-8 py-3">
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/signup" className="btn-primary text-lg px-8 py-3">
                    Start Simulating
                  </Link>
                  <Link to="/login" className="btn-secondary text-lg px-8 py-3">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything You Need to{' '}
          <span className="text-gradient">Learn & Trade</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '📊',
              title: 'Live Order Book',
              desc: 'Real-time bid/ask spreads with market and limit order simulation. Watch the order book update dynamically.',
            },
            {
              icon: '💼',
              title: 'Portfolio Tracker',
              desc: 'Track your mock holdings, P&L, transaction history, and portfolio valuation with interactive charts.',
            },
            {
              icon: '💳',
              title: 'Mock Payments',
              desc: 'Simulated Stripe Checkout flow for deposits and withdrawals. Experience real payment UX without real money.',
            },
            {
              icon: '🔐',
              title: 'Role-Based Access',
              desc: 'Standard investor and administrator roles. Admins can adjust valuations and trigger news events.',
            },
            {
              icon: '📈',
              title: 'Market Simulation',
              desc: 'Share prices react to simulated trades and admin-triggered events. Learn how liquidity works.',
            },
            {
              icon: '🎓',
              title: 'Educational Focus',
              desc: 'Built for finance students, fintech developers, and SpaceX enthusiasts who want to learn by doing.',
            },
          ].map((feature) => (
            <div key={feature.title} className="card hover:border-gray-600 transition-all duration-300">
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass-panel p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Trading?
          </h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Jump in with $100,000 in simulated capital. No signup required — use the demo account.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/login" className="btn-primary text-lg px-8 py-3">
              Demo Login
            </Link>
            <span className="text-sm text-gray-500">
              demo@spacexshares.com / demo123
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}