import React from 'react';
import { Heart, ShieldCheck, Smile, Sparkles } from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              
              {/* Badge above the owners photo */}
              <div className="mb-4 flex items-center justify-center lg:justify-start">
                <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200 shadow-xs">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> SOBRE A JK LOCAÇÕES
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-100 bg-amber-50 relative group">
                <ImageWithFallback
                  src="https://i.postimg.cc/c4NFctdF/proprietarios.png"
                  alt="Proprietários da JK Locações de Brinquedos em Manaus"
                  fallbackTitle="Proprietários JK Locações"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-6">
              Levando Alegria para Sua Festa
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              <p>
                Na <strong className="text-slate-900 font-bold">JK Locações</strong>, entendemos que o aniversário do seu filho é um dos dias mais especiais do ano. Por isso, nossa missão vai muito além de apenas alugar brinquedos: <strong className="text-slate-900 font-semibold">criamos momentos inesquecíveis e repletos de sorrisos</strong> em Manaus.
              </p>

              <p>
                Oferecemos um <strong className="text-slate-900 font-semibold">atendimento personalizado</strong> desde o primeiro contato, auxiliando na escolha dos equipamentos ideais (pula-pula, piscina de bolinhas, infláveis gigantes e o famoso futebol de sabão).
              </p>

              <p>
                Para a sua total tranquilidade, contamos com <strong className="text-rose-600 font-bold">monitores próprios e treinados</strong>, que cuidam da recreação e segurança das crianças durante o evento. Além disso, todos os nossos brinquedos passam por higienização rigorosa e manutenção preventiva.
              </p>
            </div>

            {/* Highlight Box */}
            <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Atendimento ágil e sem complicação:
                  </p>
                  <p className="text-sm font-black text-emerald-700">
                    Consulte a disponibilidade da sua data e receba seu orçamento na hora!
                  </p>
                </div>
              </div>

              <a
                href={createWhatsAppUrl('Olá! Li sobre a história e os diferenciais da JK Locações e quero garantir meus brinquedos para o meu evento em Manaus!')}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all"
                id="about-whatsapp-btn"
              >
                Garantir Data
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
