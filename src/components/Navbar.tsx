import React, { useState } from 'react';
import { MessageCircle, Menu, X, Instagram, Phone, Sparkles } from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/companyData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Brinquedos', href: '#brinquedos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Simular Festa', href: '#simulador' },
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <a href="#inicio" className="flex items-center gap-3 group" id="navbar-brand-logo">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-sky-500 p-0.5 shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-white rounded-[14px] flex flex-col items-center justify-center text-center">
                <span className="font-heading font-black text-xl leading-none bg-gradient-to-r from-rose-600 via-amber-600 to-sky-600 bg-clip-text text-transparent">
                  JK
                </span>
                <span className="text-[8px] font-extrabold uppercase tracking-tighter text-slate-500 leading-none">
                  FESTAS
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-2xl font-black tracking-tight text-slate-900 group-hover:text-rose-600 transition-colors">
                  JK Locações
                </span>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-300">
                  Manaus
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Locação de Brinquedos Infantis 🎉
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-rose-600 transition-colors py-1 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            ))}
          </nav>

          {/* Action CTAs: Instagram & WhatsApp */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:from-pink-700 hover:to-amber-600 text-white px-4 py-2.5 rounded-2xl text-sm font-bold shadow-md shadow-rose-500/20 hover:shadow-lg hover:shadow-rose-500/30 hover:-translate-y-0.5 transition-all duration-200"
              title="Instagram JK Locações"
              id="navbar-instagram-btn"
            >
              <Instagram className="w-4 h-4 text-white" />
              <span>Instagram</span>
            </a>

            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-700 hover:to-green-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all duration-200"
              id="navbar-whatsapp-cta"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Pedir Orçamento</span>
            </a>
          </div>

          {/* Mobile menu buttons */}
          <div className="flex sm:hidden items-center gap-1.5">
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-gradient-to-r from-pink-600 to-rose-500 text-white px-2.5 py-2 rounded-xl text-xs font-bold shadow-sm"
              aria-label="Instagram JK Locações"
            >
              <Instagram className="w-3.5 h-3.5 text-white" />
              <span>Instagram</span>
            </a>
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-emerald-600 text-white px-2.5 py-2 rounded-xl text-xs font-bold shadow-sm"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Menu de Navegação"
              id="navbar-mobile-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-amber-100 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-2 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-amber-50 hover:text-rose-600"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-3 border-t border-slate-100">
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl font-bold shadow-md text-base"
              id="mobile-menu-whatsapp-btn"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              Solicitar Orçamento no WhatsApp
            </a>
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-800 py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-200"
              id="mobile-menu-instagram-btn"
            >
              <Instagram className="w-4 h-4 text-rose-600" />
              Siga no Instagram @jklocacao_debrinquedos
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
