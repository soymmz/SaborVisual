
import React, { useState } from 'react';

const Hero: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Floating Elements */}
      <img 
        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200" 
        alt="Ensalada" 
        className="absolute top-40 -left-10 w-32 h-32 object-cover rounded-full shadow-2xl animate-float opacity-80 hidden lg:block"
      />
      <img 
        src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=200" 
        alt="Brochetas" 
        className="absolute bottom-40 right-10 w-40 h-40 object-cover rounded-full shadow-2xl animate-float-delayed opacity-80 hidden lg:block"
      />
      
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-block px-4 py-1.5 mb-6 bg-green-100 text-green-800 rounded-full text-xs font-bold uppercase tracking-wider">
          🔥 Servicio IA #1 en Uruguay
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 mb-6 leading-tight max-w-4xl mx-auto">
          Vende más por los ojos con fotos de <span className="text-green-600">Nivel Pro.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-500 mb-10 max-w-2xl mx-auto leading-relaxed">
          Sin fotógrafos costosos ni cerrar la cocina. Recibí tus fotos profesionales optimizadas por IA en 48hs y dominá PedidosYa.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button className="w-full sm:w-auto px-8 py-4 bg-zinc-900 text-white rounded-full font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95">
            Quiero mi prueba gratis
          </button>
          <button className="w-full sm:w-auto px-8 py-4 border-2 border-zinc-200 text-zinc-900 rounded-full font-bold text-lg hover:bg-zinc-50 transition-colors">
            Ver catálogo
          </button>
        </div>

        {/* Before/After Slider Container */}
        <div className="max-w-4xl mx-auto relative group">
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            {/* After Image (Always bottom) */}
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover" 
                alt="After IA" 
              />
              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur px-4 py-1 rounded-lg text-sm font-bold shadow-sm">
                Después (Con IA)
              </div>
            </div>

            {/* Before Image (Top, Clipped) */}
            <div 
              className="absolute inset-0 z-10 overflow-hidden" 
              style={{ width: `${sliderValue}%` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale brightness-50 contrast-75" 
                alt="Before IA" 
                style={{ width: `${100 / (sliderValue / 100)}%`, maxWidth: 'none' }}
              />
              <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur px-4 py-1 rounded-lg text-sm font-bold text-white shadow-sm">
                Antes (Celular)
              </div>
            </div>

            {/* Control Bar */}
            <div 
              className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-ew-resize flex items-center justify-center"
              style={{ left: `${sliderValue}%` }}
            >
              <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center -translate-x-1/2 group-active:scale-125 transition-transform">
                <svg className="w-6 h-6 text-zinc-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7l-5 5m0 0l5 5m-5-5h18m-5-12l5 5m0 0l-5 5" />
                </svg>
              </div>
            </div>

            {/* Hidden Input for Slider Control */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderValue} 
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="absolute inset-0 z-30 opacity-0 cursor-ew-resize w-full"
            />
          </div>
          <p className="mt-6 text-sm text-zinc-400 font-medium">Deslizá para ver la diferencia</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
