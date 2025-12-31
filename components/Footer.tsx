
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-zinc-100 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl">S</span>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-zinc-900">Sabor Visual</span>
            </div>
            <p className="text-zinc-500 max-w-sm mb-8">
              Transformamos la presencia digital de los restaurantes uruguayos a través de tecnología IA de vanguardia.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-50 rounded-full flex items-center justify-center hover:bg-zinc-100 transition-colors text-zinc-900 font-bold">IG</a>
              <a href="#" className="w-10 h-10 bg-zinc-50 rounded-full flex items-center justify-center hover:bg-zinc-100 transition-colors text-zinc-900 font-bold">TK</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Navegación</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#solucion" className="hover:text-zinc-900 transition-colors">Cómo funciona</a></li>
              <li><a href="#precios" className="hover:text-zinc-900 transition-colors">Planes</a></li>
              <li><a href="#faq" className="hover:text-zinc-900 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Contacto</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li>info@saborvisual.com.uy</li>
              <li>Montevideo, Uruguay</li>
              <li>
                <button className="bg-green-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  <span>WhatsApp</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-400 text-xs">
          <p>© 2024 Sabor Visual. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:underline">Privacidad</a>
            <a href="#" className="hover:underline">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
