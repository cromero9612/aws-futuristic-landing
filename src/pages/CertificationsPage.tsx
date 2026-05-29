import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Award, Clock, BookOpen, Play, Search } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { certifications } from '../data/certifications';
import type { Certification } from '../types';

const LEVELS: Certification['level'][] = ['Foundational', 'Associate', 'Professional', 'Specialty'];

const LEVEL_COLORS: Record<Certification['level'], { border: string; text: string; bg: string }> = {
  Foundational: { border: 'border-cyan-500/40', text: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  Associate:    { border: 'border-aws-orange/40', text: 'text-aws-orange', bg: 'bg-aws-orange/10' },
  Professional: { border: 'border-red-500/40', text: 'text-red-400', bg: 'bg-red-500/10' },
  Specialty:    { border: 'border-purple-500/40', text: 'text-purple-400', bg: 'bg-purple-500/10' },
};

function CertCard({ cert }: { cert: Certification }) {
  const { navigate } = useNavigation();
  const lc = LEVEL_COLORS[cert.level];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`glass-panel rounded-2xl p-5 border ${lc.border} transition-all cursor-pointer group relative overflow-hidden`}
      style={{ boxShadow: `0 0 0 0 ${cert.glowColor}00` }}
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 opacity-10 rounded-bl-full" style={{ background: `linear-gradient(135deg, ${cert.glowColor}, transparent)` }} />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${lc.border} ${lc.text} ${lc.bg}`}>{cert.code}</span>
            <span className={`text-[10px] font-mono ${lc.text}`}>{cert.level}</span>
          </div>
          <h3 className="font-bold text-white text-sm leading-snug group-hover:text-aws-orange transition-colors">{cert.title}</h3>
        </div>
        <div className="text-2xl flex-shrink-0">{cert.icon}</div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">{cert.description}</p>

      {/* Stats */}
      <div className="flex items-center gap-3 mb-4 text-xs font-mono text-slate-500">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{cert.duration}</span>
        <span>·</span>
        <span>{cert.examInfo.questions}Q</span>
        <span>·</span>
        <span>${cert.examInfo.cost}</span>
      </div>

      {/* Difficulty bar */}
      <div className="mb-4 space-y-1">
        <div className="flex justify-between text-[10px] font-mono text-slate-500">
          <span>{cert.difficulty}</span>
          <span>{cert.difficultyVal}%</span>
        </div>
        <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
          <div className={`h-full bg-gradient-to-r ${cert.color}`} style={{ width: `${cert.difficultyVal}%` }} />
        </div>
      </div>

      {/* Domain tags */}
      <div className="flex flex-wrap gap-1 mb-4">
        {cert.domains.slice(0, 3).map((d, i) => (
          <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/5 text-slate-500 leading-tight">{d.name.split(' ').slice(0, 2).join(' ')}</span>
        ))}
        {cert.domains.length > 3 && (
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/5 text-slate-600">+{cert.domains.length - 3}</span>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => navigate({ type: 'course', certId: cert.id })}
          className="flex-1 py-2 rounded-lg text-xs font-bold border border-white/10 text-slate-300 hover:border-white/25 hover:text-white transition-all flex items-center justify-center gap-1"
        >
          <BookOpen className="w-3 h-3" /> Estudiar
        </button>
        <button
          onClick={() => navigate({ type: 'exam', certId: cert.id })}
          className="flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 text-white"
          style={{ background: `linear-gradient(135deg, ${cert.glowColor}40, ${cert.glowColor}20)`, border: `1px solid ${cert.glowColor}40` }}
        >
          <Play className="w-3 h-3" /> Examen
        </button>
      </div>
    </motion.div>
  );
}

export default function CertificationsPage() {
  const { goBack } = useNavigation();
  const [activeLevel, setActiveLevel] = useState<Certification['level'] | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = certifications.filter(c => {
    const matchesLevel = activeLevel === 'all' || c.level === activeLevel;
    const matchesSearch = search === '' || c.title.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-dark-bg text-slate-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <button onClick={goBack} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Volver al inicio
          </button>

          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-aws-orange/30 bg-aws-orange/5 text-aws-orange text-xs font-semibold uppercase tracking-widest">
              <Award className="w-3.5 h-3.5" /> Catálogo Completo
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Todas las Certificaciones AWS
            </h1>
            <p className="text-slate-400">
              {certifications.length} certificaciones oficiales · Preguntas únicas por cert · Cursos con diagramas visuales · Modo IA adaptativo
            </p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Certificaciones', value: certifications.length },
            { label: 'Preguntas totales', value: '120+' },
            { label: 'Módulos de curso', value: '25+' },
            { label: 'Diagramas AWS', value: '15+' },
          ].map((s, i) => (
            <div key={i} className="glass-panel rounded-xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-extrabold text-aws-orange">{s.value}</p>
              <p className="text-xs text-slate-500 font-mono mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Search + filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Buscar certificación..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-aws-orange/40 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {(['all', ...LEVELS] as const).map(level => (
              <button
                key={level}
                onClick={() => setActiveLevel(level)}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all flex-shrink-0 border ${
                  activeLevel === level
                    ? 'bg-aws-orange/10 border-aws-orange/40 text-aws-orange'
                    : 'border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {level === 'all' ? 'Todas' : level}
              </button>
            ))}
          </div>
        </div>

        {/* Certs by level */}
        {(activeLevel === 'all' ? LEVELS : [activeLevel]).map(level => {
          const levelCerts = filtered.filter(c => c.level === level);
          if (levelCerts.length === 0) return null;
          const lc = LEVEL_COLORS[level];
          return (
            <div key={level} className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-xs font-mono px-3 py-1 rounded-full border ${lc.border} ${lc.text} ${lc.bg} font-bold uppercase tracking-widest`}>{level}</span>
                <div className="flex-1 h-px bg-white/5" />
                <span className="text-xs text-slate-600 font-mono">{levelCerts.length} cert{levelCerts.length > 1 ? 's' : ''}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {levelCerts.map(cert => (
                  <CertCard key={cert.id} cert={cert} />
                ))}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No se encontraron certificaciones para "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
