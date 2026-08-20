import React from 'react';
import { MapPin, Clock, Instagram, MessageCircle, Phone, Sparkles, Building2 } from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/companyData';

export const CompanyInfo: React.FC = () => {
  return (
    <section id="contato" className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 mb-3">
            <Building2 className="w-3.5 h-3.5" /> CANAIS DE ATENDIMENTO
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-3">
            Informações da Empresa
          </h2>
          <p className="text-base text-slate-600">
            Estamos prontos para atender você todos os dias em Manaus e levar alegria ao seu evento!
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Endereço & Cidade */}
          <div className="bg-amber-50/40 p-6 rounded-3xl border border-amber-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center mb-4 shadow-md shadow-amber-500/20">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-extrabold uppercase text-amber-800 tracking-wider block mb-1">
                📍 Endereço & Cidade
              </span>
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-1">
                Manaus - AM
              </h3>
              <p className="text-sm text-slate-600">
                Rua Rio Carabinave, 41<br />
                Bairro Novo Aleixo - Manaus AM
              </p>
            </div>
            <p className="text-xs text-slate-500 mt-4 pt-3 border-t border-amber-200/60">
              Atendemos todas as zonas de Manaus
            </p>
          </div>

          {/* Card 2: Horário de Funcionamento */}
          <div className="bg-amber-50/40 p-6 rounded-3xl border border-amber-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center mb-4 shadow-md shadow-sky-500/20">
                <Clock className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-extrabold uppercase text-sky-800 tracking-wider block mb-1">
                🕒 Horário de Atendimento
              </span>
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-1">
                Todos os Dias
              </h3>
              <p className="text-sm text-slate-600">
                Segunda a Domingo<br />
                Atendimento ágil para reservas e orçamentos
              </p>
            </div>
            <p className="text-xs text-emerald-700 font-semibold mt-4 pt-3 border-t border-amber-200/60">
              🟢 Equipe online para responder
            </p>
          </div>

          {/* Card 3: WhatsApp Oficial */}
          <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mb-4 shadow-md shadow-emerald-500/20">
                <MessageCircle className="w-6 h-6 fill-white" />
              </div>
              <span className="text-[11px] font-extrabold uppercase text-emerald-800 tracking-wider block mb-1">
                📱 WhatsApp
              </span>
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-1">
                {COMPANY_INFO.phoneDisplay}
              </h3>
              <p className="text-sm text-slate-600">
                Tire dúvidas, solicite fotos e faça seu orçamento com nossa equipe.
              </p>
            </div>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-3 border-t border-emerald-200 flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800"
              id="company-info-whatsapp-link"
            >
              <span>Conversar no WhatsApp</span> &rarr;
            </a>
          </div>

          {/* Card 4: Instagram Oficial */}
          <div className="bg-rose-50/50 p-6 rounded-3xl border border-rose-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-500 text-white flex items-center justify-center mb-4 shadow-md shadow-rose-500/20">
                <Instagram className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-extrabold uppercase text-rose-800 tracking-wider block mb-1">
                📸 Instagram
              </span>
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-1 truncate">
                {COMPANY_INFO.instagramHandle}
              </h3>
              <p className="text-sm text-slate-600">
                Acompanhe fotos diárias de festas reais e novidades de brinquedos.
              </p>
            </div>
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-3 border-t border-rose-200 flex items-center gap-1 text-xs font-bold text-rose-700 hover:text-rose-800"
              id="company-info-instagram-link"
            >
              <span>Seguir no Instagram</span> &rarr;
            </a>
          </div>

        </div>

        {/* Additional information card */}
        <div className="mt-8 bg-gradient-to-r from-emerald-100 via-amber-50 to-emerald-100 p-4 sm:p-5 rounded-2xl border border-emerald-300 text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-slate-800 text-sm">
          <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>
            <strong>Atendimento Rápido:</strong> <strong className="text-emerald-800">Equipe pronta para atender e reservar seus brinquedos</strong> em toda a cidade de Manaus!
          </span>
        </div>

      </div>
    </section>
  );
};
