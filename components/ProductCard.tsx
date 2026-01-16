import React from 'react';
import { Product } from '../types';
import { ShieldCheck, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  product: Product;
  featured?: boolean;
}

export const ProductCard: React.FC<Props> = ({ product, featured = false }) => {
  return (
    <Link to={`/supplier/${product.supplierId}`} className={`group block relative bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-xl transition-all duration-500 ${featured ? 'md:col-span-2 md:row-span-2' : ''}`}>
      <div className={`relative overflow-hidden ${featured ? 'aspect-[4/3] md:aspect-square' : 'aspect-[3/4]'}`}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
        
        {/* Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
           {product.isOrganic && (
             <span className="bg-heritage-green/90 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
               <Leaf className="w-3 h-3" /> Organic
             </span>
           )}
           {product.isHandmade && (
             <span className="bg-heritage-terracotta/90 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full shadow-sm">
               Handmade
             </span>
           )}
        </div>
      </div>

      <div className="p-4 relative">
        <div className="mb-2">
          <span className="text-xs font-medium text-heritage-terracotta uppercase tracking-wider">{product.category}</span>
        </div>
        <h3 className={`font-serif text-heritage-indigo font-medium leading-tight mb-2 ${featured ? 'text-2xl' : 'text-lg'}`}>
          {product.name}
        </h3>
        
        <div className="flex justify-between items-end mt-4 pt-4 border-t border-stone-100">
          <div>
            <p className="text-xs text-stone-400">Price Range</p>
            <p className="font-semibold text-heritage-indigo">{product.priceRange}</p>
          </div>
          <div className="text-right">
             <p className="text-xs text-stone-400">MOQ</p>
             <p className="font-medium text-stone-600">{product.minOrderQty}</p>
          </div>
        </div>
      </div>
      
      {/* Verification Overlay Indicator */}
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur md:p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
         <ShieldCheck className="w-5 h-5 text-heritage-gold" />
      </div>
    </Link>
  );
};