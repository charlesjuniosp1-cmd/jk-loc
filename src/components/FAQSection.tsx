import React, { useState } from 'react';
import { HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, createWhatsAppUrl } from '../data/companyData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>('1');

  const toggle = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  return (
    <section className="py-16 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 mb-3">
            <HelpCircle className="w-3.5 h-3.5" /> DÚVIDAS FREQUENTES
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-4">
            Tudo o Que Você Precisa Saber
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Respostas simples e diretas para você planejar a festa do seu filho sem dúvidas.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-amber-400 bg-amber-50/40 shadow-sm'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                }`}
                id={`faq-item-${item.id}`}
              >
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-heading font-bold text-slate-900 text-base sm:text-lg cursor-pointer"
                >
                  <span>{item.question}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                    isOpen ? 'bg-amber-500 text-slate-950 rotate-180' : 'bg-slate-200 text-slate-600'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-amber-200/50 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions? */}
        <div className="mt-10 text-center p-6 rounded-2xl bg-slate-50 border border-slate-200">
          <p className="font-heading font-bold text-slate-800 text-base mb-2">
            Ainda tem alguma dúvida específica para o seu evento?
          </p>
          <a
            href={createWhatsAppUrl('Olá! Tenho uma dúvida sobre a locação de brinquedos para minha festa na JK Locações.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-extrabold text-sm underline"
          >
            <MessageCircle className="w-4 h-4" />
            Tire sua dúvida diretamente no WhatsApp da JK Locações
          </a>
        </div>

      </div>
    </section>
  );
};
