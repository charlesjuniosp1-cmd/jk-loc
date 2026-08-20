import React from 'react';
import { Instagram, MessageCircle, Heart, MapPin } from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/companyData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Col 1: Brand & Slogan */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-sky-500 p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <span className="font-heading font-black text-lg text-amber-400">JK</span>
                </div>
              </div>
              <span className="font-heading text-2xl font-black text-white">
                JK Locações
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm mb-4 leading-relaxed">
              Locação de brinquedos infantis em Manaus - AM. Pula-pula, piscina de bolinhas, infláveis, futebol de sabão e monitores dedicados. Transformamos sua festa em pura alegria.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Rua Rio Carabinave, 41 - Novo Aleixo, Manaus - AM</span>
            </div>
          </div>

          {/* Col 2: Brinquedos */}
          <div>
            <h4 className="font-heading text-base font-bold text-white mb-3">
              Nossos Brinquedos
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#brinquedos" className="hover:text-amber-400 transition-colors">Cama Elástica / Pula-Pula</a></li>
              <li><a href="#brinquedos" className="hover:text-amber-400 transition-colors">Piscina de Bolinhas</a></li>
              <li><a href="#brinquedos" className="hover:text-amber-400 transition-colors">Futebol de Sabão</a></li>
              <li><a href="#brinquedos" className="hover:text-amber-400 transition-colors">Tobogã & Castelo Inflável</a></li>
              <li><a href="#simulador" className="hover:text-amber-400 transition-colors">Monte Seu Pacote</a></li>
            </ul>
          </div>

          {/* Col 3: Redes & Contato */}
          <div>
            <h4 className="font-heading text-base font-bold text-white mb-3">
              Fale Conosco
            </h4>
            <div className="space-y-3">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-rose-400 hover:text-rose-300 font-semibold"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram: {COMPANY_INFO.instagramHandle}</span>
              </a>

              <p className="text-xs text-slate-400">
                Horário: Todos os dias (Segunda a Domingo)
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} <strong>JK Locações</strong>. Todos os direitos reservados. Manaus - AM.
          </p>

          <p className="flex items-center gap-1">
            Diversão garantida para as crianças de Manaus com <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </p>
        </div>

      </div>
    </footer>
  );
};
