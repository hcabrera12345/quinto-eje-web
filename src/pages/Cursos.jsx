import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, GraduationCap, MessageSquare, X, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import PaginaBase, { Titulo, WHATSAPP_URL } from '../components/PaginaBase.jsx';
import { cursosProximos, cursosRealizados, fotos } from '../data/portafolio.js';

const MENSAJE = 'Buen día. Quiero información sobre los cursos de Quinto Eje Ingeniería.';
const fotoPorId = Object.fromEntries(fotos.map((f) => [f.id, f]));

// Visor de fotos a pantalla completa (Esc cierra, flechas cambian de foto)
const Visor = ({ indice, onCerrar, onCambiar }) => {
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') onCerrar();
      if (e.key === 'ArrowRight') onCambiar(1);
      if (e.key === 'ArrowLeft') onCambiar(-1);
    };
    window.addEventListener('keydown', tecla);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', tecla); document.body.style.overflow = ''; };
  }, [onCerrar, onCambiar]);
  const f = fotos[indice];
  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" onClick={onCerrar} role="dialog" aria-modal="true" aria-label={f.alt}>
      <button className="absolute top-4 right-4 text-white/80 hover:text-neon" onClick={onCerrar} aria-label="Cerrar"><X size={32} /></button>
      {fotos.length > 1 && (
        <>
          <button className="absolute left-2 sm:left-6 text-white/80 hover:text-neon" onClick={(e) => { e.stopPropagation(); onCambiar(-1); }} aria-label="Foto anterior"><ChevronLeft size={40} /></button>
          <button className="absolute right-2 sm:right-6 text-white/80 hover:text-neon" onClick={(e) => { e.stopPropagation(); onCambiar(1); }} aria-label="Foto siguiente"><ChevronRight size={40} /></button>
        </>
      )}
      <figure className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
        <img src={f.src} alt={f.alt} className="w-full max-h-[80vh] object-contain rounded-xl" />
        <figcaption className="mt-3 text-center text-gray-300 font-display text-sm">{f.alt}</figcaption>
      </figure>
    </div>
  );
};

const Cursos = () => {
  const [visor, setVisor] = useState(null);
  const abrir = (id) => setVisor(fotos.findIndex((f) => f.id === id));
  const cambiar = (paso) => setVisor((i) => (i + paso + fotos.length) % fotos.length);

  return (
    <PaginaBase actual="/cursos/" mensajeWhatsApp={MENSAJE}>
      {/* Portada */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-block mb-6 px-5 py-2 border border-neon/40 rounded-full bg-white/5 backdrop-blur-md">
              <span className="text-neon text-xs sm:text-sm font-mono font-medium tracking-wider">&lt; Quinto Eje Academia / 2026 &gt;</span>
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-7xl mb-6 leading-tight">
              <span className="text-white">Cursos </span><span className="text-gradient-premium">realizados</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-display leading-relaxed">
              Formación práctica en inteligencia artificial para empresas, docentes, jóvenes y adultos mayores, con certificado del CIFTT de la Universidad Autónoma Gabriel René Moreno.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Próximos */}
      {cursosProximos.length > 0 && (
        <section className="pb-16 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="glassmorphism-strong rounded-3xl p-6 sm:p-10">
              <span className="text-neon font-mono text-xs sm:text-sm tracking-[0.25em] uppercase">Inscripciones abiertas</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white mt-3 mb-8">Próximos cursos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cursosProximos.map((c) => (
                  <div key={c.titulo} className="p-5 sm:p-6 rounded-2xl bg-neon/10 border border-neon/40">
                    <h3 className="font-display font-bold text-xl text-white mb-3">{c.titulo}</h3>
                    <div className="space-y-1 text-sm text-gray-300 font-display">
                      <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-neon shrink-0" /> {c.fecha}</p>
                      <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-neon shrink-0" /> {c.lugar} · {c.modalidad}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href={WHATSAPP_URL(MENSAJE)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 px-6 py-4 bg-neon hover:bg-cyan-400 text-obsidian font-display font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(0,242,254,0.4)]">
                <MessageSquare className="w-5 h-5" /> Inscribirme por WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Realizados */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Titulo etiqueta="Experiencia">Lo que ya dictamos</Titulo>
          <div className="space-y-6">
            {cursosRealizados.map((c, idx) => {
              const fotosCurso = c.fotos.map((id) => fotoPorId[id]).filter(Boolean);
              return (
                <motion.article key={c.titulo} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
                  className="glassmorphism rounded-3xl overflow-hidden hover:border-neon/40 transition-colors">
                  <div className={`grid grid-cols-1 ${fotosCurso.length ? 'lg:grid-cols-2' : ''}`}>
                    <div className="p-6 sm:p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-neon/10 text-neon rounded-xl flex items-center justify-center shrink-0"><GraduationCap className="w-6 h-6" /></div>
                        <span className="px-3 py-1 bg-neon/10 border border-neon/30 text-neon rounded-full font-mono text-xs">{c.modalidad}</span>
                      </div>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3 leading-tight">{c.titulo}</h3>
                      {(c.fecha || c.lugar) && (
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-1 mb-4 text-sm text-gray-400 font-display">
                          {c.fecha && <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-neon" /> {c.fecha}</span>}
                          {c.lugar && <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-neon" /> {c.lugar}</span>}
                        </div>
                      )}
                      <p className="text-gray-300 font-display leading-relaxed">{c.descripcion}</p>
                    </div>
                    {fotosCurso.length > 0 && (
                      <div className={`grid gap-1 ${fotosCurso.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                        {fotosCurso.map((f) => (
                          <button key={f.id} onClick={() => abrir(f.id)} className="relative group overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[280px]" aria-label={`Ver foto: ${f.alt}`}>
                            <img src={f.mini} alt={f.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Galería */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Titulo etiqueta="Galería">Fotos de nuestros cursos</Titulo>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fotos.map((f) => (
              <button key={f.id} onClick={() => abrir(f.id)} className="relative group overflow-hidden rounded-2xl border border-white/10 aspect-[16/10] text-left" aria-label={`Ver foto: ${f.alt}`}>
                <img src={f.mini} alt={f.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                  <span className="flex items-center gap-2 text-white font-display font-bold text-sm"><Award className="w-4 h-4 text-neon" /> {f.curso}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {visor !== null && <Visor indice={visor} onCerrar={() => setVisor(null)} onCambiar={cambiar} />}
    </PaginaBase>
  );
};

export default Cursos;
