
import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center">
            <span className="text-white font-black text-xl">S</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight">Sabor Visual</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
          <a href="#solucion" className="hover:text-zinc-900 transition-colors">Cómo funciona</a>
          <a href="#precios" className="hover:text-zinc-900 transition-colors">Planes</a>
          <a href="#faq" className="hover:text-zinc-900 transition-colors">Preguntas</a>
        </div>

        <a 
          href="https://wa.me/your-number" 
          className="bg-zinc-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:scale-105 transition-transform active:scale-95"
        >
          Prueba Gratis
        </a>
      </div>
    </nav>
  );
};

export default Header;
