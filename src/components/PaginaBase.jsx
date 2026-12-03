import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import MenuPrincipal from './MenuPrincipal.jsx';

// Estructura común de las páginas internas (cursos, artículos): menú principal, fondo con marca de agua y pie.
export const WHATSAPP_URL = (mensaje) =>
  `https://wa.me/59176306717?text=${encodeURIComponent(mensaje)}`;

export const Titulo = ({ etiqueta, children }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 sm:mb-14">
    {etiqueta && <span className="text-neon font-mono text-xs sm:text-sm tracking-[0.25em] uppercase">{etiqueta}</span>}
    <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl mt-3 text-gradient-premium leading-tight">{children}</h2>
  </motion.div>
);

// activo: ítem del menú que corresponde a la página (capacitaciones para /cursos/, asesoramiento para /articulos/)
const PaginaBase = ({ activo, children }) => (
  <div className="bg-obsidian text-platinum font-body overflow-x-hidden relative min-h-screen">
    <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
      <img src="/Quinto_Eje_logo_ALTA_CALIDAD.png" alt="" className="w-[150vw] md:w-[80vw] opacity-5 object-contain" />
    </div>

    <MenuPrincipal activo={activo} />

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
