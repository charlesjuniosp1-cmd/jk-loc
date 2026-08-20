import React from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/companyData';

export const TopBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-rose-600 via-amber-500 to-emerald-500 text-white text-xs sm:text-sm font-semibold py-2 px-4 shadow-sm relative z-40 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 mx-auto sm:mx-0 text-center sm:text-left">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-200 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-300"></span>
          </span>
          <Sparkles className="w-4 h-4 text-yellow-200 animate-spin hidden sm:inline shrink-0" />
          <span>
            <strong className="font-extrabold uppercase tracking-wide bg-white/20 px-2 py-0.5 rounded text-white mr-1.5">
              Diversão em Manaus:
            </strong>
            Reserve com antecedência e garanta a data dos sonhos para sua festa!
          </span>
        </div>

        <a
          href={createWhatsAppUrl('Olá! Gostaria de solicitar um orçamento para aluguel de brinquedos na JK Locações!')}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 bg-white text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm hover:bg-yellow-300 hover:scale-105 transition-all duration-200"
          id="top-banner-whatsapp-cta"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
          Pedir Orçamento
        </a>
      </div>
    </div>
  );
};
