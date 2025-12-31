
import React from 'react';

const Problem: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-zinc-900 text-white rounded-[3rem] mx-4 my-10 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 blur-[100px]" />
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
            Tu comida es increíble, pero tus fotos dicen lo contrario.
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            En PedidosYa y UberEats, el cliente decide en 3 segundos. Si tu foto está oscura, con flash o sombras duras, el "hambre visual" desaparece y el cliente sigue de largo.
          </p>
          
          <ul className="space-y-4">
            {[
              "Fotos oscuras = Menos confianza",
              "Colores opacos = Comida que parece fría",
              "Sin videos atractivos = Menos alcance en Instagram"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center">
                  <span className="text-red-500 font-bold">✕</span>
                </div>
                <span className="text-zinc-300 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="relative">
          <div className="bg-zinc-800 p-8 rounded-3xl border border-zinc-700 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl">💡</div>
              <div>
                <h4 className="font-bold text-lg">Dato Clave</h4>
                <p className="text-zinc-500 text-sm">Estudio de mercado 2024</p>
              </div>
            </div>
            <p className="text-3xl font-black text-green-400 mb-2">+40%</p>
            <p className="text-zinc-300">Aumento promedio en clics cuando el plato tiene una iluminación profesional optimizada.</p>
          </div>
          
          {/* Floating Ingredients Placeholder */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-orange-200/20 rounded-full blur-2xl animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Problem;
