import React from 'react';
import { MessageCircle, Sparkles, Gift, ShieldCheck, Clock } from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/companyData';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-rose-600 via-amber-500 to-emerald-600 text-white">
      {/* Playful background circles */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Discount chip */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-6 border border-white/30">
          <Gift className="w-4 h-4 text-yellow-300" />
          <span>VAGAS LIMITADAS PARA ESTE FIM DE SEMANA</span>
        </div>

        {/* Title */}
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight mb-4">
          Sua Diversão Garantida!
        </h2>

        <p className="font-heading text-xl sm:text-2xl font-bold text-yellow-200 mb-4 max-w-2xl mx-auto">
          Garanta a diversão da sua festa agora mesmo!
        </p>

        <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto mb-10 leading-relaxed">
          Faça sua reserva com a <strong className="text-white font-bold">JK Locações</strong> com total tranquilidade: <strong className="text-yellow-300 font-black">equipamentos novos, higienizados e monitores dedicados</strong> para animar e cuidar das crianças em Manaus. Não deixe para depois e garanta a data dos sonhos do seu filho!
        </p>

        {/* Big Highlighted WhatsApp Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3.5 bg-slate-950 hover:bg-slate-900 text-white font-black text-xl px-10 py-5 rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300 group border-2 border-yellow-400 animate-whatsapp-pulse"
            id="final-cta-whatsapp-btn"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="w-6 h-6 fill-white" />
            </div>
            <span>🎉 Falar no WhatsApp</span>
          </a>
        </div>

        {/* Reassurance points */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-white/90">
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-yellow-300" /> Resposta em minutos
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-yellow-300" /> Monitores próprios inclusos
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-yellow-300" /> Manaus e Região
          </span>
        </div>

      </div>
    </section>
  );
};
