import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MessageSquare } from 'lucide-react';

// Estructura común de las páginas internas (cursos, artículos): barra con logo, fondo con marca de agua y pie.
export const WHATSAPP_URL = (mensaje) =>
  `https://wa.me/59176306717?text=${encodeURIComponent(mensaje)}`;

export const Titulo = ({ etiqueta, children }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 sm:mb-14">
    {etiqueta && <span className="text-neon font-mono text-xs sm:text-sm tracking-[0.25em] uppercase">{etiqueta}</span>}
    <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl mt-3 text-gradient-premium leading-tight">{children}</h2>
  </motion.div>
);

const enlaces = [
  { href: '/#servicios', texto: 'Servicios' },
  { href: '/cursos/', texto: 'Cursos' },
  { href: '/articulos/', texto: 'Artículos' },
];

const PaginaBase = ({ actual, mensajeWhatsApp, children }) => (
  <div className="bg-obsidian text-platinum font-body overflow-x-hidden relative min-h-screen">
    <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
      <img src="/Quinto_Eje_logo_ALTA_CALIDAD.png" alt="" className="w-[150vw] md:w-[80vw] opacity-5 object-contain" />
    </div>

    <nav className="fixed top-0 w-full z-50 glassmorphism-strong border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex justify-between items-center gap-4">
        <a href="/" className="flex items-center group shrink-0" aria-label="Volver al inicio de Quinto Eje Ingeniería">
          <img src="/Quinto_Eje_logo_ALTA_CALIDAD.png" alt="Quinto Eje Ingeniería" className="w-28 md:w-40 h-auto object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(0,242,254,0.6)]" />
        </a>
        <div className="flex items-center gap-4 sm:gap-8 font-display font-bold text-sm sm:text-base">
          {enlaces.map((e) => (
            <a key={e.href} href={e.href} className={`transition-colors hover:text-neon ${actual === e.href ? 'text-neon' : 'text-gray-300'} ${e.href === '/#servicios' ? 'hidden sm:inline' : ''}`}>
              {e.texto}
            </a>
          ))}
          <a href={WHATSAPP_URL(mensajeWhatsApp)} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center gap-2 px-4 py-2 border border-neon/60 text-neon hover:bg-neon hover:text-obsidian rounded-lg transition-all">
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>
    </nav>

    <main className="relative z-10">{children}</main>

    <footer className="border-t border-white/10 py-10 glassmorphism-strong relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <a href="/" className="inline-flex items-center gap-2 text-gray-300 hover:text-neon font-display font-bold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Volver a quintoejeingenieria.com
        </a>
        <a href="/#contacto" className="inline-flex items-center gap-2 text-gray-400 hover:text-neon font-display transition-colors">
          Contacto <ArrowRight className="w-4 h-4" />
        </a>
        <div className="text-gray-400 font-mono text-sm tracking-wider">© 2026 QUINTO EJE. <span className="text-neon">FLUID INNOVATION.</span></div>
      </div>
    </footer>
  </div>
);

export default PaginaBase;
