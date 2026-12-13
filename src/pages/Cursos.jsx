import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, GraduationCap, MessageSquare, X, ChevronLeft, ChevronRight, Video, Building2, Camera, ArrowRight } from 'lucide-react';
import PaginaBase, { WHATSAPP_URL } from '../components/PaginaBase.jsx';
import { cursosProximos, cursosRealizados, fotos, PORTADAS } from '../data/portafolio.js';

const MENSAJE = 'Buen día. Quiero información sobre los cursos de Quinto Eje Ingeniería.';
const fotoPorId = Object.fromEntries(fotos.map((f) => [f.id, f]));

// Tipo de cada actividad, para el filtro y el ícono de la tarjeta
const tipoDe = (c) => (c.modalidad === 'Webinar' ? 'webinar' : c.modalidad === 'In company' ? 'empresa' : 'curso');
const TIPOS = {
  curso: { texto: 'Curso', icono: GraduationCap },
  webinar: { texto: 'Webinar', icono: Video },
  empresa: { texto: 'Empresas', icono: Building2 },
};

const actividades = [
  ...cursosProximos.map((c) => ({ ...c, proximo: true, tipo: 'curso', fotos: c.fotos || [] })),
  ...cursosRealizados.map((c) => ({ ...c, proximo: false, tipo: tipoDe(c) })),
];

// Los próximos con `abierto: false` están anunciados pero todavía no reciben inscripciones
const etiquetaDe = (a) => (a.proximo ? (a.abierto === false ? 'Próximamente' : 'Inscripciones abiertas') : TIPOS[a.tipo].texto);
const hayAbiertos = cursosProximos.some((c) => c.abierto !== false);

const FILTROS = [
  { id: 'todos', texto: 'Todos', ok: () => true },
  { id: 'proximos', texto: 'Próximos', ok: (a) => a.proximo },
  { id: 'curso', texto: 'Cursos', ok: (a) => !a.proximo && a.tipo === 'curso' },
  { id: 'webinar', texto: 'Webinars', ok: (a) => a.tipo === 'webinar' },
  { id: 'empresa', texto: 'Empresas', ok: (a) => a.tipo === 'empresa' },
];

// Portada de la tarjeta: la primera foto propia del curso; si no tiene, su imagen de referencia;
// y si tampoco, un panel con el ícono de su tipo.
const imagenDe = (a) => {
  const propia = a.fotos?.[0] && fotoPorId[a.fotos[0]];
  if (propia) return { src: propia.src, mini: propia.mini, alt: propia.alt, credito: '' };
  const ref = a.portada && PORTADAS[a.portada];
  if (ref) return { ...ref, alt: a.titulo };
  return null;
};

const Portada = ({ a, alto = 'aspect-[16/10]', grande = false }) => {
  const img = imagenDe(a);
  const Icono = TIPOS[a.tipo].icono;
  if (img) {
    return (
      <div className={`relative ${alto} overflow-hidden bg-midnight`}>
        <img src={grande ? img.src : img.mini} alt={img.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"></div>
      </div>
    );
  }
  return (
    <div className={`relative ${alto} overflow-hidden bg-gradient-to-br from-cyan-500/25 via-midnight to-obsidian flex items-center justify-center`}>
      <Icono className="w-14 h-14 text-neon drop-shadow-[0_0_15px_rgba(0,242,254,0.6)]" />
    </div>
  );
};

// Visor de fotos a pantalla completa (Esc cierra, flechas cambian de foto)
const Visor = ({ lista, indice, onCerrar, onCambiar }) => {
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') onCerrar();
      if (e.key === 'ArrowRight') onCambiar(1);
      if (e.key === 'ArrowLeft') onCambiar(-1);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [onCerrar, onCambiar]);
  const f = lista[indice];
  return (
    <div className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center p-4" onClick={onCerrar} role="dialog" aria-modal="true" aria-label={f.alt}>
      <button className="absolute top-4 right-4 text-white/80 hover:text-neon" onClick={onCerrar} aria-label="Cerrar"><X size={32} /></button>
      {lista.length > 1 && (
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

// Detalle de una actividad: portada, datos, descripción y sus fotos
const Detalle = ({ a, onCerrar, onFoto }) => {
  useEffect(() => {
    const tecla = (e) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', tecla);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', tecla); document.body.style.overflow = ''; };
  }, [onCerrar]);
  const lista = (a.fotos || []).map((id) => fotoPorId[id]).filter(Boolean);
  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6" onClick={onCerrar} role="dialog" aria-modal="true" aria-label={a.titulo}>
      <div className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-neon/30 bg-obsidian shadow-[0_0_60px_rgba(0,242,254,0.15)]" onClick={(e) => e.stopPropagation()}>
        <button className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 text-white hover:text-neon flex items-center justify-center" onClick={onCerrar} aria-label="Cerrar"><X size={22} /></button>
        <Portada a={a} alto="aspect-[16/9]" grande />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`px-3 py-1 rounded-full font-mono text-xs ${a.proximo ? 'bg-neon text-obsidian font-bold' : 'bg-neon/10 border border-neon/30 text-neon'}`}>{etiquetaDe(a)}</span>
            {a.modalidad && a.modalidad !== 'Webinar' && <span className="px-3 py-1 rounded-full font-mono text-xs border border-white/15 text-gray-300">{a.modalidad}</span>}
          </div>
          <h3 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight mb-4">{a.titulo}</h3>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-1 mb-5 text-sm text-gray-400 font-display">
            {a.fecha && <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-neon" /> {a.fecha}</span>}
            {a.lugar && <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-neon" /> {a.lugar}</span>}
          </div>
          {a.descripcion && <p className="text-gray-300 font-display leading-relaxed mb-6">{a.descripcion}</p>}
          {imagenDe(a)?.credito && <p className="-mt-4 mb-6 text-xs text-gray-500 font-mono">Imagen: {imagenDe(a).credito}</p>}
          {lista.length > 0 && (
            <>
              <p className="flex items-center gap-2 text-neon font-mono text-xs tracking-[0.2em] uppercase mb-3"><Camera className="w-4 h-4" /> Fotos</p>
              <div className="grid grid-cols-2 gap-2">
                {lista.map((f, i) => (
                  <button key={f.id} onClick={() => onFoto(lista, i)} className="relative aspect-[4/3] overflow-hidden rounded-xl group" aria-label={`Ampliar foto: ${f.alt}`}>
                    <img src={f.mini} alt={f.alt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </button>
                ))}
              </div>
            </>
          )}
          {a.proximo && (
            <a href={WHATSAPP_URL(a.abierto === false ? `Buen día. Avísenme cuando tenga fecha el curso «${a.titulo}».` : `Buen día. Quiero inscribirme en el curso «${a.titulo}».`)} target="_blank" rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 bg-neon hover:bg-cyan-400 text-obsidian font-display font-bold rounded-xl transition-all">
              <MessageSquare className="w-5 h-5" /> {a.abierto === false ? 'Avísenme por WhatsApp' : 'Inscribirme por WhatsApp'}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Cursos = () => {
  const [filtro, setFiltro] = useState('todos');
  const [detalle, setDetalle] = useState(null);
  const [visor, setVisor] = useState(null); // { lista, indice }

  const visibles = useMemo(() => actividades.filter(FILTROS.find((f) => f.id === filtro).ok), [filtro]);
  const realizadas = cursosRealizados.length;
  const maxInscritos = Math.max(0, ...cursosRealizados.map((c) => c.inscritos || 0));
  const portada = fotos[0];

  return (
    <PaginaBase activo="capacitaciones">
      {/* Portada: foto grande y título */}
      <section className="pt-28 sm:pt-36 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="lg:col-span-2 order-1">
            <div className="inline-block mb-5 px-5 py-2 border border-neon/40 rounded-full bg-white/5 backdrop-blur-md">
              <span className="text-neon text-xs sm:text-sm font-mono font-medium tracking-wider">&lt; Quinto Eje Academia / 2026 &gt;</span>
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl mb-5 leading-tight">
              <span className="text-white">Cursos y </span><span className="text-gradient-premium">webinars</span>
            </h1>
            <p className="text-lg text-gray-300 font-display leading-relaxed mb-7">
              Formación práctica en inteligencia artificial para empresas, docentes, jóvenes y adultos mayores, con certificado del CIFTT de la Universidad Autónoma Gabriel René Moreno.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={WHATSAPP_URL(MENSAJE)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-neon hover:bg-cyan-400 text-obsidian font-display font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(0,242,254,0.4)]">
                <MessageSquare className="w-5 h-5" /> {hayAbiertos ? 'Inscribirme' : 'Pedir información'}
              </a>
              <button onClick={() => { setFiltro('proximos'); document.getElementById('actividades')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-neon/50 hover:bg-neon/10 text-platinum font-display font-bold rounded-xl transition-all">
                Ver próximos cursos <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
          {portada && (
            <motion.button initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
              onClick={() => setVisor({ lista: fotos, indice: 0 })}
              className="lg:col-span-3 order-2 relative block w-full aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 group text-left" aria-label={`Ampliar foto: ${portada.alt}`}>
              <img src={portada.src} alt={portada.alt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <span className="block text-neon font-mono text-xs tracking-[0.2em] uppercase mb-1">Entrega de certificados</span>
                <span className="block text-white font-display font-bold text-lg sm:text-xl">{portada.curso} · CIFTT – UAGRM</span>
              </div>
            </motion.button>
          )}
        </div>
      </section>

      {/* Cifras */}
      <section className="pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {[
            { n: realizadas, t: 'cursos y webinars realizados en 2026' },
            ...(maxInscritos ? [{ n: maxInscritos, t: 'inscritos en el webinar «IA en Bolivia: impactos»' }] : []),
            ...(cursosProximos.length ? [{ n: cursosProximos.length, t: `${cursosProximos.length === 1 ? 'próximo curso' : 'próximos cursos'}${hayAbiertos ? ' con inscripciones abiertas' : ' en preparación'}` }] : []),
          ].map((c) => (
            <div key={c.t} className="glassmorphism rounded-2xl px-5 py-4 flex items-center gap-4">
              <span className="font-display font-black text-4xl text-neon drop-shadow-[0_0_12px_rgba(0,242,254,0.5)]">{c.n}</span>
              <span className="text-gray-400 font-display text-sm leading-snug">{c.t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Filtros y tarjetas */}
      <section id="actividades" className="py-10 sm:py-14 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto pb-2 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Filtrar actividades">
            {FILTROS.map((f) => {
              const n = actividades.filter(f.ok).length;
              const activo = filtro === f.id;
              return (
                <button key={f.id} role="tab" aria-selected={activo} onClick={() => setFiltro(f.id)}
                  className={`shrink-0 px-4 py-2 rounded-full font-display font-bold text-sm transition-all border ${activo ? 'bg-neon text-obsidian border-neon' : 'border-white/15 text-gray-300 hover:border-neon/60 hover:text-neon'}`}>
                  {f.texto} <span className={activo ? 'text-obsidian/70' : 'text-gray-500'}>{n}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibles.map((a, idx) => (
              <motion.button key={a.titulo + a.fecha} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(idx, 8) * 0.04 }}
                onClick={() => setDetalle(a)}
                className={`group text-left flex flex-col justify-start items-stretch rounded-3xl overflow-hidden border transition-all hover:-translate-y-1 ${a.proximo ? 'border-neon/60 shadow-[0_0_30px_rgba(0,242,254,0.15)]' : 'border-white/10 hover:border-neon/40'} bg-white/[0.03]`}>
                <div className="relative">
                  <Portada a={a} />
                  <span className={`absolute top-3 left-3 px-3 py-1 rounded-full font-mono text-[11px] ${a.proximo ? 'bg-neon text-obsidian font-bold' : 'bg-black/70 text-neon border border-neon/30'}`}>
                    {etiquetaDe(a)}
                  </span>
                  {a.fotos?.length > 0 && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-xs font-display flex items-center gap-1"><Camera className="w-3.5 h-3.5" /> {a.fotos.length}</span>
                  )}
                </div>
                <div className="p-5">
                  {a.fecha && <p className="flex items-center gap-2 text-xs text-gray-400 font-display mb-2"><Calendar className="w-3.5 h-3.5 text-neon" /> {a.fecha}</p>}
                  <h3 className="font-display font-bold text-lg text-white leading-snug mb-2 group-hover:text-neon transition-colors">{a.titulo}</h3>
                  {a.lugar && <p className="flex items-start gap-2 text-xs text-gray-500 font-display"><MapPin className="w-3.5 h-3.5 text-neon shrink-0 mt-0.5" /> {a.lugar}</p>}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* En <body>: dentro de <main> el menú fijo quedaría por encima y taparía el botón de cerrar */}
      {createPortal(
        <>
          {detalle && <Detalle a={detalle} onCerrar={() => setDetalle(null)} onFoto={(lista, indice) => setVisor({ lista, indice })} />}
          {visor && (
            <Visor lista={visor.lista} indice={visor.indice} onCerrar={() => setVisor(null)}
              onCambiar={(paso) => setVisor((v) => ({ ...v, indice: (v.indice + paso + v.lista.length) % v.lista.length }))} />
          )}
        </>,
        document.body,
      )}
    </PaginaBase>
  );
};

export default Cursos;
