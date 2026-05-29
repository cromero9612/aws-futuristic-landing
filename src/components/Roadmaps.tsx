import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, ArrowUpRight, BookOpen, Play, ChevronRight } from 'lucide-react';
import { certifications } from '../data/certifications';
import { useNavigation } from '../contexts/NavigationContext';
import type { Certification } from '../types';

const LEVELS: Certification['level'][] = ['Foundational', 'Associate', 'Professional', 'Specialty'];

const LEVEL_META: Record<Certification['level'], { color: string; border: string; label: string }> = {
  Foundational: { color: 'text-cyan-400', border: 'border-cyan-500/30', label: 'Fundacional' },
  Associate:    { color: 'text-aws-orange', border: 'border-aws-orange/30', label: 'Associate' },
  Professional: { color: 'text-red-400', border: 'border-red-500/30', label: 'Professional' },
  Specialty:    { color: 'text-purple-400', border: 'border-purple-500/30', label: 'Specialty' },
};

export default function Roadmaps() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { navigate } = useNavigation();

  return (
    <section id="roadmaps" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-radial-blue opacity-50 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 text-cyber-blue text-xs font-semibold uppercase tracking-widest text-glow-blue">
            <Award className="w-3.5 h-3.5" />
            {certifications.length} Certificaciones Oficiales
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Rutas de Certificación AWS
          </h2>
          <p className="text-slate-400">
            Todas las certificaciones AWS organizadas por nivel. Cada una con simulador de examen, banco de preguntas exclusivo y curso con diagramas visuales.
          </p>
        </div>

        {/* Levels */}
        {LEVELS.map(level => {
          const certs = certifications.filter(c => c.level === level);
          const meta = LEVEL_META[level];
          return (
            <div key={level} className="mb-12">
              {/* Level header */}
              <div className="flex items-center gap-3 mb-5">
                <span className={`text-xs font-mono px-3 py-1.5 rounded-full border ${meta.border} ${meta.color} font-bold uppercase tracking-widest`}>
                  {meta.label}
                </span>
                <div className="flex-1 h-px bg-white/5" />
                <span className="text-xs text-slate-600 font-mono">{certs.length} cert{certs.length > 1 ? 's' : ''}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {certs.map(cert => {
                  const isSelected = selectedId === cert.id;
                  return (
                    <motion.div
                      key={cert.id}
                      layout
                      onClick={() => setSelectedId(isSelected ? null : cert.id)}
                      className={`glass-panel rounded-2xl p-5 cursor-pointer relative overflow-hidden transition-all duration-300 ${
                        isSelected ? `border-aws-orange/40 md:col-span-2 lg:col-span-3` : 'hover:border-white/20'
                      }`}
                      whileHover={!isSelected ? { y: -4 } : {}}
                    >
                      {/* Corner glow */}
                      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${cert.color} opacity-10 rounded-bl-full pointer-events-none`} />

                      <div className={`grid gap-4 ${isSelected ? 'md:grid-cols-3 pt-4 border-t border-white/5' : 'grid-cols-1'}`}>

                        {/* Col 1: Info */}
                        <div className="space-y-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-2xl">{cert.icon}</span>
                                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">{cert.code}</span>
                              </div>
                              <h3 className="text-base font-bold text-white leading-snug">{cert.title}</h3>
                              {isSelected && <p className="text-xs text-slate-400 mt-1 leading-relaxed">{cert.description}</p>}
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <Clock className="w-3.5 h-3.5 text-slate-500" />
                            <p className="text-xs text-slate-400">{cert.duration}</p>
                          </div>

                          {/* Difficulty */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-mono text-slate-500">DIFICULTAD: {cert.difficulty}</span>
                              <span className="text-slate-400 font-bold">{cert.difficultyVal}%</span>
                            </div>
                            <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                              <div className={`h-full bg-gradient-to-r ${cert.color}`} style={{ width: `${cert.difficultyVal}%` }} />
                            </div>
                          </div>

                          {/* Salary */}
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-slate-500">SALARIO:</span>
                            <span className="text-xs font-bold text-green-400">{cert.salary}</span>
                          </div>

                          {/* Tech badges */}
                          <div className="flex flex-wrap gap-1.5">
                            {cert.domains.slice(0, 3).map((d, i) => (
                              <span key={i} className="px-2 py-1 rounded bg-white/[0.03] border border-white/5 text-[10px] text-slate-400 font-mono">
                                {d.name.split(' ').slice(0, 2).join(' ')}
                              </span>
                            ))}
                          </div>

                          {/* Action buttons — always visible */}
                          <div className="flex gap-2 pt-1" onClick={e => e.stopPropagation()}>
                            <button
                              onClick={() => navigate({ type: 'course', certId: cert.id })}
                              className="flex-1 py-2 rounded-lg text-xs font-bold border border-white/10 text-slate-300 hover:border-white/25 hover:text-white transition-all flex items-center justify-center gap-1"
                            >
                              <BookOpen className="w-3 h-3" /> Estudiar
                            </button>
                            <button
                              onClick={() => navigate({ type: 'exam', certId: cert.id })}
                              className="flex-1 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-aws-orange to-amber-500 text-white shadow-sm shadow-orange-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-1"
                            >
                              <Play className="w-3 h-3" /> Examen
                            </button>
                          </div>
                        </div>

                        {/* Col 2: Domains (expanded) */}
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-3"
                          >
                            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                              <Award className="w-3.5 h-3.5 text-aws-orange" /> Dominios del Examen
                            </p>
                            {cert.domains.map((d, i) => (
                              <div key={i} className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span className="text-slate-400">{d.name}</span>
                                  <span className="text-aws-orange font-mono font-bold">{d.percentage}%</span>
                                </div>
                                <div className="w-full bg-slate-800/80 rounded-full h-1.5">
                                  <div className={`h-full bg-gradient-to-r ${cert.color} opacity-80`} style={{ width: `${d.percentage}%` }} />
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {/* Col 3: Syllabus topics (expanded) */}
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 }}
                            className="space-y-3"
                          >
                            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5 text-aws-orange" /> Temas Clave
                            </p>
                            <ul className="space-y-1.5">
                              {cert.domains.flatMap(d => d.topics).slice(0, 8).map((t, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                                  <span className="w-1.5 h-1.5 rounded-full bg-aws-orange mt-1.5 flex-shrink-0" />
                                  {t}
                                </li>
                              ))}
                            </ul>
                            <div className="pt-2 space-y-1">
                              <p className="text-[10px] font-mono text-slate-500">INFO DEL EXAMEN REAL</p>
                              <p className="text-xs text-slate-400">{cert.examInfo.questions} preguntas · {cert.examInfo.duration} min · ${cert.examInfo.cost} USD</p>
                              <p className="text-xs text-slate-400">Puntaje mínimo: {cert.examInfo.passingScore}/1000</p>
                              {cert.prerequisites.length > 0 && (
                                <p className="text-xs text-amber-400/80">Req: {cert.prerequisites.join(', ')}</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* Collapsed footer */}
                      {!isSelected && (
                        <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/5 text-xs font-mono text-slate-500">
                          <span>Ver detalles del roadmap</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* CTA */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate({ type: 'certifications' })}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-aws-orange to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.99] transition-all"
          >
            Ver Todas las Certificaciones <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
