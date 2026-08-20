import React from 'react';
import { MessageCircle, Instagram, Sparkles, Star, ShieldCheck, HeartHandshake } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-8 pb-14 md:pt-12 md:pb-20 overflow-hidden">
      {/* Playful background decorative blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-rose-400/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-sky-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Promo Tag & Location Pill */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-5">
          <span className="inline-flex items-center gap-1.5 bg-rose-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            DIVERSÃO GARANTIDA PARA SUA FESTA
          </span>
          <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-amber-200">
            📍 Manaus - AM e Região
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] mb-4">
          <span className="text-slate-900 block mb-1">JK Locações</span>
          <span className="bg-gradient-to-r from-rose-500 via-amber-500 to-sky-500 bg-clip-text text-transparent block">
            Diversão Garantida!
          </span>
        </h1>

        {/* Engaging Subheading */}
        <p className="text-xl sm:text-2xl font-bold text-slate-800 mb-4 font-heading max-w-2xl mx-auto">
          Transformamos sua festa em um momento inesquecível!
        </p>
        
        <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Brinquedos infláveis, pula-pula, futebol de sabão e espaço kids com <strong className="text-slate-900 font-semibold">monitores próprios</strong>, segurança total e <strong className="text-emerald-700 font-bold">atendimento personalizado</strong> em toda Manaus.
        </p>

        {/* Action Buttons: WhatsApp Primary + Instagram Secondary */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-10 max-w-md sm:max-w-none mx-auto">
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 hover:from-emerald-700 hover:to-green-600 text-white font-extrabold text-lg px-8 py-4 rounded-2xl shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-1 transition-all duration-200 animate-whatsapp-pulse"
            id="hero-primary-whatsapp-btn"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="w-5 h-5 fill-white" />
            </div>
            <span>🎉 Solicitar Orçamento</span>
          </a>

          <a
            href={COMPANY_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 hover:border-rose-400 font-bold text-base px-6 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 group"
            id="hero-secondary-instagram-btn"
          >
            <Instagram className="w-5 h-5 text-rose-500 group-hover:scale-110 transition-transform" />
            <span>📸 Ver Instagram</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-amber-200/70 text-left max-w-2xl mx-auto">
          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-amber-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 leading-tight">100% Seguro</p>
              <p className="text-[11px] text-slate-500">Higienizados</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-amber-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 leading-tight">Monitores</p>
              <p className="text-[11px] text-slate-500">Equipe Própria</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-amber-100 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 leading-tight">Nota Máxima</p>
              <p className="text-[11px] text-slate-500">Pelos Pais em Manaus</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
