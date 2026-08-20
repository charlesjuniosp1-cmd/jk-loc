import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const PhotoGallery: React.FC = () => {
  return (
    <section id="galeria" className="py-8 bg-amber-50/40 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <a
          href={COMPANY_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:from-pink-700 hover:to-amber-600 text-white font-extrabold text-base sm:text-lg px-8 py-4 sm:py-5 rounded-2xl shadow-xl shadow-rose-500/25 hover:shadow-2xl hover:shadow-rose-500/35 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
          id="gallery-instagram-full-btn"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Instagram className="w-5 h-5 text-white" />
          </div>
          <span>Veja mais fotos e vídeos no nosso Instagram @jklocacao_debrinquedos</span>
          <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </section>
  );
};

