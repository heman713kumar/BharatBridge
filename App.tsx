import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { TopNavbar, BottomNav } from './components/Navigation';
import { HomePage } from './pages/Home';
import { SupplierProfile } from './pages/SupplierProfile';

// Wrapper to handle scroll on route change
const ScrollToTop = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-heritage-cream font-sans text-heritage-indigo selection:bg-heritage-terracotta selection:text-white">
        <TopNavbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/suppliers" element={<HomePage />} /> {/* Reusing Home for demo simplicity */}
            <Route path="/supplier/:id" element={<SupplierProfile />} />
            {/* Fallback */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <BottomNav />
        
        {/* Simple Footer */}
        <footer className="bg-heritage-indigo text-white/60 py-12 px-4 md:hidden">
          <div className="max-w-7xl mx-auto text-center">
             <p className="font-serif text-lg text-white mb-2">BharatBridge</p>
             <p className="text-xs">© 2024 Global B2B Marketplace. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;