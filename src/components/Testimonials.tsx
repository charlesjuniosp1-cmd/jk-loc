import React from 'react';
import { Star, Quote, Heart, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/companyData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-amber-50/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 mb-3">
            ⭐ DEPOIMENTOS REAIS
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-4">
            O Que os Pais em Manaus Dizem
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A satisfação das famílias e a alegria das crianças são o nosso maior compromisso.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
              id={`testimonial-${t.id}`}
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-slate-600 ml-1">5.0</span>
                </div>

                <Quote className="w-8 h-8 text-amber-300/60 mb-2" />

                <p className="text-sm text-slate-700 leading-relaxed italic mb-6">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-sm">
                    {t.name}
                  </h3>
                  <p className="text-[11px] text-slate-500">{t.childAge}</p>
                  <p className="text-[10px] font-semibold text-rose-600">📍 {t.neighborhood}</p>
                </div>

                <span className="text-[10px] font-bold bg-amber-50 text-amber-900 px-2 py-1 rounded-md border border-amber-200">
                  {t.event}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
