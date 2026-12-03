import React, { useState } from 'react';
import { ChevronDown, Menu, X, MessageSquare } from 'lucide-react';

// Menú principal del sitio, el mismo en el inicio y en las páginas internas.
// Capacitaciones despliega los cursos realizados; Asesoramiento despliega los artículos.
export const WHATSAPP_GENERAL = `https://wa.me/59176306717?text=${encodeURIComponent('Buen día. Quiero información de Quinto Eje Ingeniería.')}`;

export const MENU = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'servicios', texto: 'Servicios' },
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'capacitaciones', texto: 'Capacitaciones', sub: [{ href: '/cursos/', texto: 'Cursos y webinars realizados' }] },
  { id: 'asesoramiento', texto: 'Asesoramiento', sub: [{ href: '/articulos/', texto: 'Artículos publicados' }] },
  { id: 'contacto', texto: 'Contacto' },
];

// enInicio: en la página de inicio los ítems bajan a su sección; en las demás llevan a /#seccion.
// activo: id del ítem resaltado (sección actual o el ítem padre de la página interna).
const MenuPrincipal = ({ enInicio = false, activo = '', onSeccion, logoClick }) => {
  const [abierto, setAbierto] = useState(false);

  const irA = (e, id) => {
    setAbierto(false);
    if (enInicio && onSeccion) { e.preventDefault(); onSeccion(id); }
  };

  return (
    <nav className="fixed top-0 w-full z-50 glassmorphism-strong border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 lg:py-6 flex justify-between items-center gap-4">
        <a href="/" onClick={(e) => { if (enInicio && logoClick) { e.preventDefault(); logoClick(); } }} className="flex items-center group shrink-0" aria-label="Quinto Eje Ingeniería, inicio">
          <img src="/Quinto_Eje_logo_ALTA_CALIDAD.png" alt="Quinto Eje Ingeniería" className="w-28 md:w-36 xl:w-44 h-auto object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(0,242,254,0.6)]" />
        </a>

        {/* Escritorio */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 font-display">
          {MENU.map((item) => (
            <div key={item.id} className="relative group">
              <a href={`/#${item.id}`} onClick={(e) => irA(e, item.id)}
                className={`flex items-center gap-1 text-base xl:text-lg font-bold transition-all hover:text-neon ${activo === item.id ? 'text-neon drop-shadow-[0_0_8px_rgba(0,242,254,0.8)]' : 'text-gray-300'}`}>
                {item.texto}
                {item.sub && <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}
              </a>
              {item.sub && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
                  <div className="min-w-[250px] rounded-xl border border-neon/30 bg-obsidian/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,242,254,0.15)] p-2">
                    {item.sub.map((s) => (
                      <a key={s.href} href={s.href} className="block px-4 py-3 rounded-lg text-sm font-bold text-gray-200 hover:text-neon hover:bg-white/5 transition-colors">
                        {s.texto}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 border border-neon/60 text-neon hover:bg-neon hover:text-obsidian rounded-lg font-bold transition-all">
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
        </div>

        {/* Celular y tablet */}
        <button className="lg:hidden text-gray-300" onClick={() => setAbierto(!abierto)} aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto}>
          {abierto ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {abierto && (
        <div className="lg:hidden bg-obsidian/95 backdrop-blur-xl border-t border-white/10 px-6 py-3 max-h-[80vh] overflow-y-auto">
          {MENU.map((item) => (
            <div key={item.id} className="border-b border-white/5">
              <a href={`/#${item.id}`} onClick={(e) => irA(e, item.id)}
                className={`block py-3 font-display font-bold ${activo === item.id ? 'text-neon' : 'text-gray-300'} hover:text-neon`}>
                {item.texto}
              </a>
              {item.sub && item.sub.map((s) => (
                <a key={s.href} href={s.href} className="block pl-5 pb-3 -mt-1 font-display text-sm text-gray-400 hover:text-neon">
                  ↳ {s.texto}
                </a>
              ))}
            </div>
          ))}
          <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer" className="mt-4 mb-2 inline-flex items-center gap-2 px-4 py-2 border border-neon/60 text-neon rounded-lg font-display font-bold">
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
};

export default MenuPrincipal;
