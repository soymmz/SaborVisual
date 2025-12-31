
import React, { useState } from 'react';

interface Plan {
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
}

const Pricing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'solo' | 'mix'>('solo');

  const soloPlans: Plan[] = [
    { name: "IMAGEN 01", price: "3.000", features: ["10 Imágenes de producto", "Optimización IA", "Entrega 48hs", "Formato Delivery"] },
    { name: "IMAGEN 02", price: "3.900", popular: true, features: ["15 Imágenes de producto", "Optimización IA", "Entrega 48hs", "Retoque Avanzado", "Soporte Prioritario"] },
    { name: "IMAGEN 03", price: "4.900", features: ["25 Imágenes de producto", "Optimización IA", "Entrega 48hs", "Retoque Avanzado", "Menú Completo"] },
  ];

  const mixPlans: Plan[] = [
    { name: "MIX 01", price: "4.200", features: ["10 Imágenes", "2 Videos (Reels)", "Optimización IA", "Entrega 48hs"] },
    { name: "MIX 02", price: "6.200", popular: true, features: ["15 Imágenes", "4 Videos (Reels)", "Optimización IA", "Entrega 48hs", "Guión para Reels"] },
    { name: "MIX 03", price: "8.900", features: ["25 Imágenes", "8 Videos (Reels)", "Optimización IA", "Entrega 48hs", "Estrategia Visual"] },
  ];

  const currentPlans = activeTab === 'solo' ? soloPlans : mixPlans;

  return (
    <section id="precios" className="py-24 px-6 bg-[#f0f4f0] rounded-[4rem] mx-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Elegí el plan ideal para tu cocina</h2>
          
          <div className="inline-flex p-1 bg-white rounded-full shadow-sm border border-zinc-200">
            <button 
              onClick={() => setActiveTab('solo')}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${activeTab === 'solo' ? 'bg-zinc-900 text-white shadow-md' : 'text-zinc-500 hover:text-zinc-900'}`}
            >
              Solo Imágenes
            </button>
            <button 
              onClick={() => setActiveTab('mix')}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${activeTab === 'mix' ? 'bg-zinc-900 text-white shadow-md' : 'text-zinc-500 hover:text-zinc-900'}`}
            >
              Packs Mix
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {currentPlans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative p-8 rounded-[2.5rem] flex flex-col transition-all duration-500 ${plan.popular ? 'bg-white shadow-2xl scale-105 z-10 border-2 border-green-500/20' : 'bg-white/60 border border-zinc-200'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  Más Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-zinc-400 font-bold uppercase tracking-widest text-xs mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">$ {plan.price}</span>
                  <span className="text-zinc-500 font-bold">UYU</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-medium text-zinc-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-2xl font-black text-sm transition-all active:scale-95 ${plan.popular ? 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-lg shadow-zinc-200' : 'bg-white border-2 border-zinc-200 text-zinc-900 hover:bg-zinc-50'}`}>
                Elegir este plan
              </button>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-zinc-500 font-medium">
          ✨ Todos los planes incluyen entrega en 48hs y optimización IA de alta gama.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
