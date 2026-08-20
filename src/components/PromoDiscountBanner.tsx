import React from 'react';
import { Sparkles, MessageCircle, CalendarCheck, Clock, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/companyData';

export const PromoDiscountBanner: React.FC = () => {
  return (
    <section className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-600 p-1 shadow-xl shadow-amber-500/15">
        <div className="relative rounded-[22px] bg-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Booking Left Info */}
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-amber-500 text-white flex flex-col items-center justify-center p-2 shrink-0 shadow-lg shadow-emerald-500/25">
              <CalendarCheck className="w-8 h-8 animate-bounce mb-0.5" />
              <span className="font-heading text-xs font-black uppercase tracking-wider">
                RESERVA
              </span>
            </div>
            
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 mb-1.5">
                <Sparkles className="w-3 h-3 text-amber-500" /> ATENDIMENTO ÁGIL EM MANAUS
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                Garanta a data da sua festa com <span className="text-emerald-600 underline decoration-amber-400">total antecedência e tranquilidade</span>!
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-xl">
                Planeje o aniversário do seu filho com a melhor estrutura: brinquedos novos, higienizados e equipe de monitores dedicados em Manaus.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="w-full md:w-auto shrink-0 flex flex-col items-center">
            <a
              href={createWhatsAppUrl('Olá! Gostaria de consultar a disponibilidade da minha data na JK Locações.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:scale-105 transition-all duration-200"
              id="promo-card-claim-whatsapp-btn"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Garantir Minha Data</span>
            </a>
            <span className="text-[11px] text-slate-500 mt-1.5 font-medium flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-500" /> Vagas limitadas por final de semana
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
