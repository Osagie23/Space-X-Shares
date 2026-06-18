import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const PortfolioContext = createContext(null);

const PORTFOLIO_KEY = 'spacex_shares_portfolio';

const INITIAL_PORTFOLIO = {
  cashBalance: 100000,
  holdings: [
    { id: 1, symbol: 'SPCE', name: 'SpaceX Common Equity', shares: 0, avgPrice: 0 },
  ],
  transactions: [],
};

// Simulated order book data
const INITIAL_ORDER_BOOK = {
  bids: [
    { price: 187.50, shares: 250, total: 46875 },
    { price: 185.00, shares: 500, total: 92500 },
    { price: 182.25, shares: 150, total: 27337.50 },
    { price: 180.00, shares: 800, total: 144000 },
    { price: 178.50, shares: 300, total: 53550 },
  ],
  asks: [
    { price: 190.00, shares: 200, total: 38000 },
    { price: 192.50, shares: 350, total: 67375 },
    { price: 195.00, shares: 600, total: 117000 },
    { price: 197.75, shares: 150, total: 29662.50 },
    { price: 200.00, shares: 400, total: 80000 },
  ],
};

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(null);
  const [orderBook, setOrderBook] = useState(INITIAL_ORDER_BOOK);
  const [sharePrice, setSharePrice] = useState(188.75);
  const [priceHistory, setPriceHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(PORTFOLIO_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setPortfolio(parsed.portfolio || INITIAL_PORTFOLIO);
        setSharePrice(parsed.sharePrice ?? 188.75);
        setOrderBook(parsed.orderBook || INITIAL_ORDER_BOOK);
        setPriceHistory(parsed.priceHistory || generateMockHistory());
      } else {
        setPortfolio(INITIAL_PORTFOLIO);
        setPriceHistory(generateMockHistory());
      }
    } catch {
      setPortfolio(INITIAL_PORTFOLIO);
      setPriceHistory(generateMockHistory());
    } finally {
      setLoading(false);
    }
  }, []);

  // Persist to localStorage whenever data changes
  useEffect(() => {
    if (!portfolio || loading) return;
    localStorage.setItem(
      PORTFOLIO_KEY,
      JSON.stringify({ portfolio, sharePrice, orderBook, priceHistory })
    );
  }, [portfolio, sharePrice, orderBook, priceHistory, loading]);

  const placeOrder = useCallback(
    (type, price, shares) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const totalCost = price * shares;

          setPortfolio((prev) => {
            if (!prev) return prev;

            const holding = prev.holdings[0];

            if (type === 'buy') {
              if (totalCost > prev.cashBalance) {
                reject(new Error('Insufficient cash balance'));
                return prev;
              }

              const totalShares = holding.shares + shares;
              const totalCostBasis = holding.shares * holding.avgPrice + totalCost;
              const newAvgPrice = totalShares > 0 ? totalCostBasis / totalShares : 0;

              const newHolding = {
                ...holding,
                shares: totalShares,
                avgPrice: newAvgPrice,
              };

              const transaction = {
                id: Date.now(),
                type: 'buy',
                shares,
                price,
                total: totalCost,
                timestamp: new Date().toISOString(),
                status: 'executed',
              };

              return {
                ...prev,
                cashBalance: prev.cashBalance - totalCost,
                holdings: [newHolding],
                transactions: [...prev.transactions, transaction],
              };
            } else {
              // sell
              if (shares > holding.shares) {
                reject(new Error('Insufficient shares to sell'));
                return prev;
              }

              const newHolding = {
                ...holding,
                shares: holding.shares - shares,
                avgPrice: holding.avgPrice,
              };

              const transaction = {
                id: Date.now(),
                type: 'sell',
                shares,
                price,
                total: totalCost,
                timestamp: new Date().toISOString(),
                status: 'executed',
              };

              return {
                ...prev,
                cashBalance: prev.cashBalance + totalCost,
                holdings: [newHolding],
                transactions: [...prev.transactions, transaction],
              };
            }
          });

          // Slightly move share price based on trade
          const impact = type === 'buy' ? 0.5 : -0.5;
          setSharePrice((prev) => Math.max(50, Math.min(500, prev + impact)));

          resolve({ success: true, type, shares, price, total: totalCost });
        }, 600);
      });
    },
    []
  );

  const depositFunds = useCallback((amount) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setPortfolio((prev) => {
          if (!prev) return prev;
          const transaction = {
            id: Date.now(),
            type: 'deposit',
            shares: 0,
            price: 0,
            total: amount,
            timestamp: new Date().toISOString(),
            status: 'completed',
          };
          return {
            ...prev,
            cashBalance: prev.cashBalance + amount,
            transactions: [...prev.transactions, transaction],
          };
        });
        resolve({ success: true, amount });
      }, 1000);
    });
  }, []);

  const withdrawFunds = useCallback((amount) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        setPortfolio((prev) => {
          if (!prev) return prev;
          if (amount > prev.cashBalance) {
            reject(new Error('Insufficient cash balance'));
            return prev;
          }
          const transaction = {
            id: Date.now(),
            type: 'withdrawal',
            shares: 0,
            price: 0,
            total: amount,
            timestamp: new Date().toISOString(),
            status: 'completed',
          };
          return {
            ...prev,
            cashBalance: prev.cashBalance - amount,
            transactions: [...prev.transactions, transaction],
          };
        });
        resolve({ success: true, amount });
      }, 1000);
    });
  }, []);

  const updateSharePrice = useCallback((newPrice) => {
    setSharePrice((prev) => {
      const stamp = { price: newPrice, timestamp: new Date().toISOString() };
      setPriceHistory((h) => [...h.slice(-120), stamp]);
      return newPrice;
    });
  }, []);

  const clearPortfolio = useCallback(() => {
    setPortfolio(INITIAL_PORTFOLIO);
    setSharePrice(188.75);
    setOrderBook(INITIAL_ORDER_BOOK);
    setPriceHistory(generateMockHistory());
    localStorage.removeItem(PORTFOLIO_KEY);
  }, []);

  const value = {
    portfolio,
    orderBook,
    sharePrice,
    priceHistory,
    loading,
    placeOrder,
    depositFunds,
    withdrawFunds,
    updateSharePrice,
    clearPortfolio,
    portfolioValue: portfolio
      ? portfolio.cashBalance + portfolio.holdings[0].shares * sharePrice
      : 0,
    totalShares: portfolio ? portfolio.holdings[0].shares : 0,
  };

  return (
    <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}

function generateMockHistory() {
  const history = [];
  let price = 180;
  const now = Date.now();
  for (let i = 120; i >= 0; i--) {
    const change = (Math.random() - 0.48) * 4;
    price = Math.max(140, Math.min(280, price + change));
    history.push({
      price: Math.round(price * 100) / 100,
      timestamp: new Date(now - i * 3600000).toISOString(),
    });
  }
  return history;
}