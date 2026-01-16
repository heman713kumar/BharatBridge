import React, { useState } from 'react';
import { Search, SlidersHorizontal, ArrowRight, Play } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, SUPPLIERS } from '../constants';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Textiles', 'Auto Components', 'Engineering', 'Apparel', 'Spices'];

  return (
    <div className="min-h-screen pb-24">
      {/* Hero / Welcome Section */}
      <section className="relative pt-8 pb-12 px-4 md:pt-16 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-4xl md:text-6xl text-heritage-indigo mb-4 max-w-2xl leading-tight">
            Discover India's <span className="text-heritage-terracotta italic">Finest</span> Craftsmanship & Engineering.
          </h1>
          <p className="text-stone-500 text-lg mb-8 max-w-xl">
            A curated marketplace connecting global businesses with verified Indian MSMEs. Sourcing made transparent, trustworthy, and beautiful.
          </p>
          
          {/* Enhanced Search Bar */}
          <div className="relative max-w-3xl bg-white rounded-2xl shadow-soft p-2 flex items-center border border-stone-100 transition-shadow hover:shadow-lg">
            <div className="pl-4 pr-3 text-stone-400">
              <Search className="w-6 h-6" />
            </div>
            <input 
              type="text" 
              placeholder="Search products, suppliers, or certifications (e.g., ISO 9001)..." 
              className="flex-1 py-3 text-lg bg-transparent border-none outline-none text-heritage-indigo placeholder-stone-300 font-sans"
            />
            <button className="hidden md:flex items-center gap-2 px-6 py-3 bg-stone-100 hover:bg-stone-200 text-heritage-indigo rounded-xl font-medium transition-colors mr-2">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
            <button className="px-8 py-3 bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white rounded-xl font-medium shadow-lg shadow-heritage-terracotta/20 transition-all">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="px-4 mb-12 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto flex gap-4 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat 
                  ? 'bg-heritage-indigo text-white shadow-lg shadow-indigo-900/10' 
                  : 'bg-white text-stone-500 border border-stone-200 hover:border-heritage-indigo/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Suppliers (Horizontal Scroll) */}
      <section className="mb-16">
        <div className="max-w-7xl mx-auto px-4 mb-6 flex justify-between items-end">
          <div>
            <span className="text-heritage-gold font-bold uppercase tracking-widest text-xs mb-1 block">Verified Partners</span>
            <h2 className="font-serif text-3xl text-heritage-indigo">Featured Suppliers</h2>
          </div>
          <Link to="/suppliers" className="flex items-center gap-2 text-heritage-terracotta font-medium hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-x-auto no-scrollbar pb-8 px-4">
          <div className="flex gap-6 max-w-7xl mx-auto min-w-max">
            {SUPPLIERS.map((supplier) => (
              <Link to={`/supplier/${supplier.id}`} key={supplier.id} className="relative w-80 md:w-96 rounded-2xl overflow-hidden shadow-soft group block">
                <div className="h-48 overflow-hidden relative">
                   <img src={supplier.bannerImage} alt={supplier.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                   <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                   {/* Play Button Overlay hint for virtual tour */}
                   <div className="absolute bottom-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                     <Play className="w-4 h-4 fill-current" />
                   </div>
                </div>
                <div className="p-5 bg-white">
                  <div className="flex items-start justify-between mb-2">
                     <h3 className="font-serif text-xl text-heritage-indigo">{supplier.name}</h3>
                     <span className="bg-heritage-gold/10 text-heritage-gold text-[10px] font-bold px-2 py-1 rounded uppercase border border-heritage-gold/20">
                       {supplier.msmeStatus}
                     </span>
                  </div>
                  <p className="text-sm text-stone-500 line-clamp-2 mb-4">{supplier.tagline}</p>
                  <div className="flex items-center gap-2">
                    {supplier.certifications.slice(0, 3).map((cert, i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 border border-stone-200" title={cert.name}>
                        <div className="w-3 h-3 bg-stone-300 rounded-full"></div> 
                        {/* Simplistic icon rep for list view */}
                      </div>
                    ))}
                    <span className="text-xs text-stone-400 pl-1">+{supplier.certifications.length} Certs</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Masonry Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
           <h2 className="font-serif text-3xl text-heritage-indigo">Curated Collections</h2>
           <p className="text-stone-400 mt-1">Sourced directly from manufacturers across 28 states.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-max">
           {/* Manually placing featured item for masonry effect */}
           <ProductCard product={PRODUCTS[0]} featured={true} />
           {PRODUCTS.slice(1).map((product) => (
             <ProductCard key={product.id} product={product} />
           ))}
        </div>
      </section>

      {/* Trust Banner */}
      <section className="mt-20 py-16 bg-heritage-indigo text-heritage-cream">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl mb-6">Trade with Confidence</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
               <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                  <div className="text-4xl mb-3">🛡️</div>
                  <h3 className="text-xl font-medium mb-2">Verified Suppliers</h3>
                  <p className="text-sm opacity-70">Every MSME is physically verified with government registration checks.</p>
               </div>
               <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                  <div className="text-4xl mb-3">📜</div>
                  <h3 className="text-xl font-medium mb-2">Authenticated Certs</h3>
                  <p className="text-sm opacity-70">Direct integration with certification bodies to validate ISO & CE marks.</p>
               </div>
               <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                  <div className="text-4xl mb-3">🤝</div>
                  <h3 className="text-xl font-medium mb-2">Secure RFQ</h3>
                  <p className="text-sm opacity-70">End-to-end encryption for your designs, specifications, and negotiations.</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};