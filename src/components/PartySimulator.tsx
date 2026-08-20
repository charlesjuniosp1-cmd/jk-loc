import React, { useState } from 'react';
import { Calculator, Check, MessageCircle, Sparkles, Plus, Trash2, Calendar, MapPin } from 'lucide-react';
import { createWhatsAppUrl } from '../data/companyData';

interface SimulatorOption {
  id: string;
  name: string;
  category: string;
  basePriceEstimate: number;
}

const OPTIONS: SimulatorOption[] = [
  { id: 'pula-pula', name: 'Cama Elástica / Pula-Pula', category: 'Clássico', basePriceEstimate: 180 },
  { id: 'piscina', name: 'Piscina de Bolinhas Colorida', category: 'Kids', basePriceEstimate: 160 },
  { id: 'futebol', name: 'Futebol de Sabão Inflável', category: 'Mega Atração', basePriceEstimate: 350 },
  { id: 'toboga', name: 'Tobogã Inflável com Escalada', category: 'Inflável', basePriceEstimate: 320 },
  { id: 'castelo', name: 'Castelo Mágico Inflável', category: 'Inflável', basePriceEstimate: 260 },
  { id: 'monitor', name: 'Monitor Próprio Treinado', category: 'Serviço', basePriceEstimate: 100 },
];

export const PartySimulator: React.FC = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>(['pula-pula', 'piscina', 'monitor']);
  const [neighborhood, setNeighborhood] = useState<string>('');
  const [partyType, setPartyType] = useState<string>('Aniversário Infantil');

  const toggleItem = (id: string) => {
    if (selectedItems.includes(id)) {
      if (selectedItems.length > 1) {
        setSelectedItems(selectedItems.filter(i => i !== id));
      }
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const selectedObjects = OPTIONS.filter(opt => selectedItems.includes(opt.id));

  const handleSendWhatsApp = () => {
    const itemNames = selectedObjects.map(o => `• ${o.name}`).join('\n');
    const msg = `Olá! Montei meu pacote no simulador da *JK Locações*:\n\n*Itens Selecionados:*\n${itemNames}\n\n*Bairro em Manaus:* ${neighborhood}\n*Tipo de Evento:* ${partyType}\n\nComo podemos confirmar a disponibilidade e orçamento para a minha data?`;
    window.open(createWhatsAppUrl(msg), '_blank');
  };

  return (
    <section id="simulador" className="py-16 bg-gradient-to-b from-white to-amber-50/50 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mb-3">
            <Calculator className="w-3.5 h-3.5" /> SIMULADOR DE FESTA
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-3">
            Monte Seu Pacote Personalizado de Brinquedos
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Selecione os brinquedos e serviços desejados para o seu evento em Manaus e envie seu pedido com um clique no WhatsApp.
          </p>
        </div>

        {/* Simulator Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-200 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Item Selection */}
          <div className="lg:col-span-7">
            <h3 className="font-heading text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span>1. Escolha os brinquedos e serviços:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {OPTIONS.map((opt) => {
                const isSelected = selectedItems.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    onClick={() => toggleItem(opt.id)}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/40 shadow-xs'
                        : 'border-slate-200 hover:border-amber-300 bg-slate-50/50'
                    }`}
                    id={`sim-item-${opt.id}`}
                  >
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        {opt.category}
                      </span>
                      <span className="text-sm font-bold text-slate-800 leading-tight block">
                        {opt.name}
                      </span>
                    </div>

                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ml-2 ${
                      isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step 2: Location & Event Type */}
            <h3 className="font-heading text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <span>2. Local e detalhes em Manaus:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" /> Bairro / Região em Manaus:
                </label>
                <input
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Ex: Adrianópolis, Ponta Negra, Novo Aleixo..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                  id="sim-input-neighborhood"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" /> Tipo de Evento:
                </label>
                <select
                  value={partyType}
                  onChange={(e) => setPartyType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                  id="sim-select-type"
                >
                  <option value="Aniversário Infantil">Aniversário Infantil</option>
                  <option value="Festa em Condomínio">Festa em Condomínio</option>
                  <option value="Evento Escolar / Creche">Evento Escolar / Creche</option>
                  <option value="Festa em Sítio / Chácara">Festa em Sítio / Chácara</option>
                  <option value="Reunião de Família">Reunião de Família</option>
                  <option value="Outro Evento">Outro Evento</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Column: Summary & WhatsApp Action */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-amber-500/10 via-emerald-500/10 to-sky-500/10 rounded-2xl p-6 border border-emerald-200/80">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                <span className="font-heading text-base font-bold text-slate-900">
                  Resumo do Pacote
                </span>
                <span className="bg-emerald-600 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full">
                  ORÇAMENTO RÁPIDO
                </span>
              </div>

              {/* Selected List */}
              <div className="py-3 space-y-1.5 max-h-40 overflow-y-auto">
                {selectedObjects.map(item => (
                  <div key={item.id} className="flex items-center justify-between text-xs text-slate-700 bg-white/80 p-2 rounded-lg">
                    <span className="font-semibold">{item.name}</span>
                    <span className="text-emerald-700 font-bold">Incluso</span>
                  </div>
                ))}
              </div>

              {/* Package Summary */}
              <div className="mt-2 pt-3 border-t border-amber-200/80 space-y-2 text-xs">
                <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-amber-100 font-bold text-slate-800">
                  <span>Itens Selecionados:</span>
                  <span className="text-emerald-700 font-black text-sm">{selectedObjects.length} {selectedObjects.length === 1 ? 'item' : 'itens'}</span>
                </div>
                <div className="flex justify-between items-center text-slate-600 px-1 text-[11px]">
                  <span>Localização:</span>
                  <span className="font-semibold text-slate-700">{neighborhood || 'Manaus - AM'}</span>
                </div>
              </div>

              {/* Perks Included */}
              <div className="mt-3 pt-3 border-t border-amber-200/60 space-y-1 text-xs text-slate-600">
                <p className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <Check className="w-3.5 h-3.5" /> Higienização completa garantida
                </p>
                <p className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <Check className="w-3.5 h-3.5" /> Montagem pontual
                </p>
                <p className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <Check className="w-3.5 h-3.5" /> Monitores próprios disponíveis
                </p>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="mt-6 pt-4 border-t border-amber-200">
              <button
                onClick={handleSendWhatsApp}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-extrabold text-base py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-600/30 hover:scale-[1.02] transition-all cursor-pointer"
                id="simulator-send-whatsapp-btn"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Pedir Esse Pacote no WhatsApp</span>
              </button>
              <p className="text-[11px] text-center text-slate-500 mt-2">
                ⚡ Atendimento ágil e confirmação de data direto no WhatsApp.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
