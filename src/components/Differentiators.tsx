import React from 'react';
import { 
  Users, 
  ShieldCheck, 
  Sparkles, 
  Truck, 
  HeartHandshake, 
  BadgePercent,
  CheckCircle,
  MessageCircle
} from 'lucide-react';
import { DIFFERENTIATORS, createWhatsAppUrl } from '../data/companyData';

export const Differentiators: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Users':
        return <Users className="w-7 h-7 text-amber-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-emerald-500" />;
      case 'Sparkles':
        return <Sparkles className="w-7 h-7 text-rose-500" />;
      case 'Truck':
        return <Truck className="w-7 h-7 text-sky-500" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-7 h-7 text-purple-500" />;
      case 'BadgePercent':
        return <BadgePercent className="w-7 h-7 text-rose-600" />;
      default:
        return <Sparkles className="w-7 h-7 text-amber-500" />;
    }
  };

  return (
    <section id="diferenciais" className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 mb-3">
            ⭐ POR QUE ESCOLHER A JK LOCAÇÕES?
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-4">
            Tranquilidade Total para os Pais, Máxima Diversão para as Crianças
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Trabalhamos com seriedade e carinho para que seu único trabalho seja aproveitar e registrar os sorrisos.
          </p>
        </div>

        {/* Grid of 6 Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIFFERENTIATORS.map((item) => (
            <div
              key={item.id}
              className="relative p-7 rounded-3xl bg-amber-50/30 border border-amber-200/80 hover:border-rose-300 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              id={`diff-card-${item.id}`}
            >
              <div>
                {/* Badge if present */}
                {item.badge && (
                  <span className="inline-block bg-white text-slate-700 border border-amber-200 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full mb-4 shadow-2xs">
                    {item.badge}
                  </span>
                )}

                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md shadow-amber-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {getIcon(item.iconName)}
                </div>

                {/* Title & Desc */}
                <h3 className="font-heading text-xl font-bold text-slate-900 mb-2.5 group-hover:text-rose-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-amber-100/80 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Padrão de qualidade JK Locações</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick CTA strip */}
        <div className="mt-12 text-center">
          <a
            href={createWhatsAppUrl('Olá! Quero conversar com um especialista da JK Locações para planejar a festa do meu filho!')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:scale-105 transition-all"
            id="diff-whatsapp-cta"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>Falar com Nossa Equipe no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
