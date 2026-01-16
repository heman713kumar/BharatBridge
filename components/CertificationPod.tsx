import React from 'react';
import { Certification } from '../types';
import * as Icons from 'lucide-react';

interface Props {
  cert: Certification;
}

export const CertificationPod: React.FC<Props> = ({ cert }) => {
  // Dynamically load icon
  const IconComponent = (Icons as any)[cert.iconName] || Icons.Award;

  return (
    <div className="group relative flex items-center p-4 bg-white rounded-2xl border border-heritage-sand shadow-soft hover:shadow-lg transition-all duration-300 cursor-default overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-heritage-gold/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500"></div>

      {/* Seal Icon */}
      <div className="flex-shrink-0 relative">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-heritage-gold to-yellow-600 flex items-center justify-center shadow-inner text-white">
          <IconComponent className="w-6 h-6" />
        </div>
        {cert.verified && (
          <div className="absolute -bottom-1 -right-1 bg-heritage-green text-white rounded-full p-0.5 border-2 border-white">
             <Icons.Check className="w-3 h-3" strokeWidth={3} />
          </div>
        )}
      </div>

      <div className="ml-4 z-10">
        <h4 className="font-serif text-heritage-indigo font-medium text-lg leading-tight group-hover:text-heritage-terracotta transition-colors">
          {cert.name}
        </h4>
        <div className="flex items-center gap-1 text-xs text-stone-500 mt-1">
          <span className="font-medium">Issued by:</span>
          <span>{cert.issuer}</span>
        </div>
      </div>
      
      {/* Verified Tooltip/Badge on hover usually, but keeping it visible for mobile context */}
      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-heritage-green font-bold bg-green-50 px-2 py-0.5 rounded-full">
        Verified
      </div>
    </div>
  );
};