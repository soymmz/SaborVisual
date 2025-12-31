
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "¿La comida se sigue viendo real?",
      a: "¡Totalmente! Nuestra IA no crea comida falsa, lo que hace es optimizar lo que ya existe: mejora la textura para que parezca recién cocinado, ajusta la iluminación y elimina sombras molestas típicas del flash de celular."
    },
    {
      q: "¿Cómo es el proceso de entrega?",
      a: "Una vez que nos enviás las fotos por WhatsApp o nuestro panel, en menos de 48hs hábiles recibís tus imágenes optimizadas en alta resolución listas para subir."
    },
    {
      q: "¿Qué métodos de pago aceptan?",
      a: "Aceptamos transferencia bancaria, MercadoPago y redes de cobranza (Abitab/RedPagos)."
    },
    {
      q: "¿Puedo pedir una prueba antes de pagar?",
      a: "Sí, ofrecemos la primera foto optimizada de forma gratuita para que veas el potencial de tu plato antes de contratar cualquier pack."
    }
  ];

  return (
    <section id="faq" className="py-24 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl font-black text-center mb-16">Dudas frecuentes</h2>
      
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-zinc-200 rounded-3xl overflow-hidden bg-white">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-zinc-50 transition-colors"
            >
              <span className="font-bold text-lg">{faq.q}</span>
              <span className={`text-2xl transition-transform ${openIndex === i ? 'rotate-45' : ''}`}>+</span>
            </button>
            
            <div className={`px-8 transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
              <p className="text-zinc-500 leading-relaxed">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
