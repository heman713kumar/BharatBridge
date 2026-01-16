import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SUPPLIERS } from '../constants';
import { MapPin, Users, Building2, Star, CheckCircle2, MessageSquare, ExternalLink } from 'lucide-react';
import { CertificationPod } from '../components/CertificationPod';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const SupplierProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  // Default to first supplier if not found for demo purposes
  const supplier = SUPPLIERS.find(s => s.id === id) || SUPPLIERS[0];

  return (
    <div className="min-h-screen bg-heritage-cream pb-24">
      {/* Header Video/Image Loop */}
      <div className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden">
        <img 
          src={supplier.bannerImage} 
          alt="Factory Floor" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-heritage-indigo/90 via-heritage-indigo/40 to-transparent"></div>
        
        {/* Basic Info Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-end gap-4">
              <img src={supplier.logo} alt="Logo" className="w-20 h-20 md:w-24 md:h-24 rounded-xl border-4 border-white shadow-lg object-cover bg-white" />
              <div className="text-white mb-1">
                 <div className="flex items-center gap-2 mb-1">
                   <h1 className="font-serif text-2xl md:text-4xl">{supplier.name}</h1>
                   {supplier.verified && <CheckCircle2 className="text-heritage-gold w-6 h-6 fill-current" />}
                 </div>
                 <p className="text-white/80 text-sm md:text-base max-w-xl">{supplier.tagline}</p>
                 <div className="flex flex-wrap items-center gap-4 mt-3 text-xs md:text-sm text-white/70">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {supplier.location}</span>
                    <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> Est. {supplier.foundedYear}</span>
                    <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {supplier.employeeCount} Employees</span>
                 </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="flex-1 md:flex-none px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
                <MessageSquare className="w-4 h-4" /> Chat
              </button>
              <button className="flex-1 md:flex-none px-8 py-3 bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white rounded-xl font-medium shadow-lg shadow-heritage-terracotta/30 transition-all">
                Request Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* About Section */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-soft border border-stone-100">
            <h2 className="font-serif text-2xl text-heritage-indigo mb-4">About the Company</h2>
            <p className="text-stone-600 leading-relaxed">
              {supplier.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {supplier.categories.map(cat => (
                <span key={cat} className="px-3 py-1 bg-heritage-indigo/5 text-heritage-indigo text-xs font-medium rounded-full">
                  {cat}
                </span>
              ))}
            </div>
          </section>

          {/* Certification Pods (Visual Highlight) */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl text-heritage-indigo">Credentials & Compliance</h2>
              <span className="text-xs text-stone-400">Verified by BharatBridge</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {supplier.certifications.map(cert => (
                <CertificationPod key={cert.id} cert={cert} />
              ))}
            </div>
          </section>

          {/* Production Capacity Graph */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-soft border border-stone-100">
             <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl text-heritage-indigo">Production Capacity</h2>
                <select className="text-sm bg-stone-50 border-none rounded-lg p-2 text-stone-500 cursor-pointer outline-none">
                  <option>Last 6 Months</option>
                  <option>Yearly</option>
                </select>
             </div>
             <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={supplier.productionCapacity}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                   <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                   <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                   />
                   <Bar 
                    dataKey="value" 
                    fill="#2C3E50" 
                    radius={[4, 4, 0, 0]} 
                    barSize={40}
                   />
                 </BarChart>
               </ResponsiveContainer>
             </div>
             <p className="text-xs text-center text-stone-400 mt-2">Units produced per month</p>
          </section>

        </div>

        {/* Right Column: Sidebar Stats */}
        <div className="space-y-6">
          
          {/* Business Score Card */}
          <div className="bg-heritage-indigo text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-heritage-terracotta rounded-full opacity-20 blur-xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                 <span className="text-sm text-white/70 uppercase tracking-wider">Trust Score</span>
                 <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg backdrop-blur-sm">
                   <Star className="w-3 h-3 text-heritage-gold fill-current" />
                   <span className="font-bold text-sm">{supplier.rating}/5.0</span>
                 </div>
              </div>
              
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                   <span className="text-white/70">MSME Status</span>
                   <span className="font-medium text-heritage-gold">{supplier.msmeStatus} Enterprise</span>
                 </div>
                 <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                   <span className="text-white/70">Response Rate</span>
                   <span className="font-medium">{supplier.responseRate}</span>
                 </div>
                 <div className="flex justify-between items-center text-sm pb-2">
                   <span className="text-white/70">Verified Reviews</span>
                   <span className="font-medium">{supplier.reviewCount}</span>
                 </div>
              </div>
            </div>
          </div>

          {/* Market Presence */}
          <div className="bg-white rounded-2xl p-6 shadow-soft border border-stone-100">
            <h3 className="font-serif text-lg text-heritage-indigo mb-4">Export Markets</h3>
            <div className="flex flex-wrap gap-2">
              {supplier.establishedMarket.map(market => (
                <div key={market} className="flex items-center gap-1 px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-600">
                  <ExternalLink className="w-3 h-3" /> {market}
                </div>
              ))}
            </div>
          </div>
          
          {/* Contact Actions */}
          <div className="bg-heritage-sand/30 rounded-2xl p-6 border border-heritage-sand">
             <h3 className="font-serif text-lg text-heritage-indigo mb-2">Ready to source?</h3>
             <p className="text-sm text-stone-500 mb-4">Get a detailed quote directly from the manufacturer.</p>
             <button className="w-full py-3 bg-heritage-indigo text-white rounded-xl font-medium shadow-lg shadow-indigo-900/10 hover:bg-slate-800 transition-all">
                Submit RFQ
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};