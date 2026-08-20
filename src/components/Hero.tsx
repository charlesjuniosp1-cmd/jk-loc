import React from 'react';
import { MessageCircle, Instagram, Sparkles, Star, ShieldCheck, HeartHandshake } from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-6 pb-16 md:pt-10 md:pb-24 overflow-hidden">
      {/* Playful background decorative blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-rose-400/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-sky-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headings, Value Proposition & Conversion CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left">
            
            {/* Promo Tag & Location Pill */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                DIVERSÃO GARANTIDA PARA SUA FESTA
              </span>
              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-xs font-semibold px-3 py-1.5 rounded-full border border-amber-200">
                📍 Manaus - AM e Região
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] mb-4">
              <span className="text-slate-900 block mb-1">JK Locações</span>
              <span className="bg-gradient-to-r from-rose-500 via-amber-500 to-sky-500 bg-clip-text text-transparent block">
                Diversão Garantida!
              </span>
            </h1>

            {/* Engaging Subheading */}
            <p className="text-xl sm:text-2xl font-bold text-slate-800 mb-3 font-heading">
              Transformamos sua festa em um momento inesquecível!
            </p>
            
            <p className="text-base sm:text-lg text-slate-600 mb-6 lg:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Brinquedos, diversão e muita alegria para o seu evento com <strong className="text-slate-900 font-semibold">monitores próprios</strong>, segurança total e <strong className="text-emerald-700 font-bold">atendimento personalizado</strong> em toda Manaus.
            </p>

            {/* Mobile Hero Image: Displayed above the primary quote button on mobile screens */}
            <div className="block lg:hidden mb-8">
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-400 via-rose-400 to-sky-400 rounded-3xl blur-sm opacity-50"></div>
                <div className="relative rounded-3xl bg-white p-2.5 shadow-xl border border-amber-100 overflow-hidden">
                  <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden bg-amber-50">
                    <ImageWithFallback
                      src="https://postimg.cc/tYch6MzV"
                      alt="Castelo e Tobogã Inflável Divertido JK Locações em Manaus"
                      fallbackTitle="Castelo e Tobogã Inflável - JK Locações"
                      priority={true}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons: WhatsApp Primary + Instagram Secondary */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 mb-8">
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
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-amber-200/70 text-left">
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-amber-100 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">100% Seguro</p>
                  <p className="text-[11px] text-slate-500">Higienizados</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-amber-100 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">Monitores</p>
                  <p className="text-[11px] text-slate-500">Equipe Própria</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-amber-100 shadow-2xs col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 fill-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">Nota Máxima</p>
                  <p className="text-[11px] text-slate-500">Pelos Pais em Manaus</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Image Feature Spotlight (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Outer decorative glowing ring */}
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 via-rose-400 to-sky-400 rounded-3xl blur-md opacity-40 group-hover:opacity-75 transition duration-500"></div>

              {/* Main Image Card */}
              <div className="relative rounded-3xl bg-white p-3 shadow-2xl border border-amber-100 overflow-hidden">
                <div className="relative h-[340px] sm:h-[420px] rounded-2xl overflow-hidden group">
                  <ImageWithFallback
                    src="https://postimg.cc/tYch6MzV"
                    alt="Castelo e Tobogã Inflável Divertido JK Locações em Manaus"
                    fallbackTitle="Castelo e Tobogã Inflável - JK Locações"
                    priority={true}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
