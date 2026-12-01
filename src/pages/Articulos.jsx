import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, PenLine } from 'lucide-react';
import PaginaBase from '../components/PaginaBase.jsx';
import { articulos, formatearFecha } from '../data/portafolio.js';

const Articulos = () => (
  <PaginaBase actual="/articulos/" mensajeWhatsApp="Buen día. Leí uno de sus artículos y quiero conversar con Quinto Eje Ingeniería.">
    <section className="pt-32 sm:pt-40 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-block mb-6 px-5 py-2 border border-neon/40 rounded-full bg-white/5 backdrop-blur-md">
            <span className="text-neon text-xs sm:text-sm font-mono font-medium tracking-wider">&lt; Columnas de opinión / 2026 &gt;</span>
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-7xl mb-6 leading-tight">
            <span className="text-white">Artículos </span><span className="text-gradient-premium">publicados</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-display leading-relaxed">
            Columnas del Ing. Hernán Cabrera Pantoja, director y fundador de Quinto Eje Ingeniería, sobre inteligencia artificial, educación y regulación en Bolivia, publicadas en medios nacionales.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="pb-16 sm:pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        {articulos.map((a, idx) => (
          <motion.article key={a.titulo} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.04 }}
            className="glassmorphism rounded-3xl p-6 sm:p-8 hover:border-neon/40 transition-colors">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-neon/10 border border-neon/30 text-neon rounded-full font-mono text-xs">{a.tema}</span>
              <span className="flex items-center gap-2 text-sm text-gray-400 font-display"><Calendar className="w-4 h-4 text-neon" /> {formatearFecha(a.fecha)}</span>
              {a.coautor && <span className="flex items-center gap-2 text-sm text-gray-400 font-display"><PenLine className="w-4 h-4 text-neon" /> Con {a.coautor}</span>}
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4 leading-tight">
              <a href={a.medios[0].url} target="_blank" rel="noopener noreferrer" className="hover:text-neon transition-colors">{a.titulo}</a>
            </h2>
            <p className="text-gray-400 font-display leading-relaxed mb-5">{a.resumen}</p>
            <div className="flex flex-wrap gap-3">
              {a.medios.map((m) => (
                <a key={m.url} href={m.url} target="_blank" rel="noopener noreferrer"
                  title={m.tituloMedio ? `Publicado como «${m.tituloMedio}»` : undefined}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-neon/40 rounded-lg text-neon hover:bg-neon hover:text-obsidian font-display font-bold text-sm transition-all">
                  Leer en {m.nombre} <ExternalLink className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  </PaginaBase>
);

export default Articulos;
