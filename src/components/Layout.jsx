import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <footer className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              SpaceX Shares Simulator — Educational Purpose Only. Not affiliated with SpaceX.
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>Demo Credentials: admin@spacexshares.com / admin123</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}