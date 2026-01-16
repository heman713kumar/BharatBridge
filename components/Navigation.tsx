import React from 'react';
import { Search, Home, MessageSquare, User, ShoppingBag, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const TopNavbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-heritage-cream/80 backdrop-blur-md border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-heritage-terracotta rounded-lg flex items-center justify-center">
              <span className="text-white font-serif font-bold text-xl">B</span>
            </div>
            <Link to="/" className="font-serif text-2xl font-bold text-heritage-indigo tracking-tight">
              BharatBridge
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/">Discover</NavLink>
            <NavLink to="/suppliers">Suppliers</NavLink>
            <NavLink to="/rfq">RFQ Market</NavLink>
            <NavLink to="/insights">Insights</NavLink>
          </div>

          <div className="flex items-center space-x-4">
             <button className="p-2 text-heritage-indigo/70 hover:text-heritage-indigo transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden md:block px-4 py-2 bg-heritage-indigo text-white rounded-full font-medium text-sm hover:bg-slate-800 transition-colors shadow-lg shadow-indigo-900/20">
              Supplier Login
            </button>
            <button className="md:hidden p-2">
              <Menu className="w-6 h-6 text-heritage-indigo" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`text-sm font-medium transition-colors ${
        isActive ? 'text-heritage-terracotta' : 'text-heritage-indigo/70 hover:text-heritage-indigo'
      }`}
    >
      {children}
    </Link>
  );
};

export const BottomNav: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-stone-100 md:hidden z-50 pb-safe">
      <div className="flex justify-around items-center h-16">
        <BottomNavItem to="/" icon={<Home className="w-6 h-6" />} label="Home" />
        <BottomNavItem to="/search" icon={<Search className="w-6 h-6" />} label="Search" />
        <BottomNavItem to="/rfq" icon={<ShoppingBag className="w-6 h-6" />} label="RFQ" />
        <BottomNavItem to="/profile" icon={<User className="w-6 h-6" />} label="Profile" />
      </div>
    </div>
  );
};

const BottomNavItem: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-heritage-terracotta' : 'text-stone-400'}`}>
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
};