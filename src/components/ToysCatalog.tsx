import React, { useState } from 'react';
import { MessageCircle, Check, Sparkles, Shield, Users, Ruler, Star, ArrowRight } from 'lucide-react';
import { TOYS_CATALOG, createWhatsAppUrl } from '../data/companyData';
import { ToyItem } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

export const ToysCatalog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  const categories = [
    { id: 'todos', label: 'Todos os Brinquedos', icon: '🎪' },
    { id: 'pula-pula', label: 'Pula-Pula / Cama Elástica', icon: '🤸' },
    { id: 'piscina', label: 'Piscina de Bolinhas', icon: '🔴' },
    { id: 'inflavel', label: 'Brinquedos Infláveis', icon: '🏰' },
    { id: 'futebol-sabao', label: 'Futebol de Sabão', icon: '⚽' },
    { id: 'combo', label: 'Super Combos', icon: '🎁' },
  ];

  const filteredToys = activeCategory === 'todos'
    ? TOYS_CATALOG
    : TOYS_CATALOG.filter(toy => toy.category === activeCategory);

  return (
    <section id="brinquedos" className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> CATÁLOGO COMPLETO
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-4">
            Escolha os Brinquedos Perfeitos para a Sua Festa
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Todos os nossos equipamentos são novos, rigorosamente higienizados e contam com a opção de monitores próprios dedicados.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/25 scale-105'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                id={`filter-toy-${cat.id}`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Toys Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredToys.map((toy: ToyItem) => {
            const toyWhatsAppUrl = createWhatsAppUrl(
              `Olá! Gostaria de consultar a disponibilidade e solicitar orçamento para: *${toy.name}* na JK Locações.`
            );

            return (
              <div
                key={toy.id}
                className="bg-amber-50/30 rounded-3xl border border-amber-200/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group"
                id={`toy-card-${toy.id}`}
              >
                {/* Image without floating elements */}
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={toy.imageUrl}
                    alt={toy.name}
                    fallbackTitle={toy.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {toy.tag && (
                      <span className="inline-block bg-rose-50 text-rose-600 text-xs font-black px-2.5 py-0.5 rounded-md border border-rose-200 mb-2">
                        {toy.tag}
                      </span>
                    )}
                    <h3 className="font-heading text-xl font-bold text-slate-900 mb-2 group-hover:text-rose-600 transition-colors">
                      {toy.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                      {toy.shortDesc}
                    </p>

                    {/* Specs chips */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="flex items-center gap-1.5 text-xs text-slate-700 bg-white p-2 rounded-xl border border-amber-100">
                        <Users className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span className="truncate font-medium">{toy.recommendedAge}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-700 bg-white p-2 rounded-xl border border-amber-100">
                        <Ruler className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        <span className="truncate font-medium">{toy.dimensions}</span>
                      </div>
                    </div>

                    {/* Highlights bullet points */}
                    <ul className="space-y-1.5 mb-6">
                      {toy.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA button */}
                  <a
                    href={toyWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/35 transition-all duration-200"
                    id={`toy-btn-whatsapp-${toy.id}`}
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Consultar Disponibilidade</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Event Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-sky-50 via-amber-50 to-rose-50 border-2 border-dashed border-amber-300 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="font-heading text-xl font-bold text-slate-900">
              Precisa de um pacote sob medida para seu espaço?
            </h4>
            <p className="text-sm text-slate-600 mt-1">
              Montamos combinações personalizadas para escolas, condomínios, empresas e sítios em Manaus.
            </p>
          </div>
          <a
            href={createWhatsAppUrl('Olá! Gostaria de um pacote personalizado para a minha festa em Manaus!')}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:scale-105 transition-all"
            id="custom-package-whatsapp-btn"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Falar com Atendente</span>
          </a>
        </div>

      </div>
    </section>
  );
};
