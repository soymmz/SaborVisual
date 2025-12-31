
import React from 'react';

const Solution: React.FC = () => {
  const steps = [
    {
      icon: "📸",
      title: "Sacas la foto",
      desc: "Con tu celular, sin flashes raros. Solo el plato y luz natural."
    },
    {
      icon: "🪄",
      title: "Editamos con IA",
      desc: "Ajustamos colores, texturas y realismo para que el plato 'salte' de la pantalla."
    },
    {
      icon: "📈",
      title: "Subís tus ventas",
      desc: "Publicá tus nuevas fotos en delivery y redes, y preparate para los pedidos."
    }
  ];

  return (
    <section id="solucion" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4">¿Cómo funciona?</h2>
        <p className="text-zinc-500 text-lg">Tres pasos simples hacia el éxito visual de tu cocina.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <div key={i} className="group p-8 bg-white border border-zinc-100 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
              {step.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{step.title}</h3>
            <p className="text-zinc-500 leading-relaxed">{step.desc}</p>
            <div className="mt-8 flex items-center gap-2 text-green-600 font-bold text-sm">
              Paso 0{i + 1} 
              <span className="h-0.5 w-8 bg-green-600/20 rounded-full"></span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Solution;
