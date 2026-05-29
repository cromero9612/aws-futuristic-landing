import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Brain, Clock, CheckCircle, XCircle, ChevronRight,
  BarChart3, Target, Zap, RotateCcw, BookOpen, Flag, AlertTriangle,
  Layers, Play, Hash
} from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { getCertById } from '../data/certifications';
import { getAdaptiveQuestions, getQuestionsByCert } from '../data/questions';
import type { Question, PerformanceRecord } from '../types';

type ExamMode = 'select' | 'size-select' | 'running' | 'results' | 'ai-generating';
type ExamStyle = 'practice' | 'timed' | 'ai';
type ExamSizeId = 'quick' | 'standard' | 'full';

interface ExamSizeDef {
  id: ExamSizeId;
  label: string;
  sublabel: string;
  count: number;
  totalSeconds: number; // total seconds for timed mode
  icon: typeof Hash;
  color: string;
  description: string;
  badge?: string;
}

function getExamSizes(cert: { examInfo: { questions: number; duration: number; passingScore: number }; code: string }): ExamSizeDef[] {
  const realQ = cert.examInfo.questions;
  const realMin = cert.examInfo.duration;
  return [
    {
      id: 'quick',
      label: 'Práctica Rápida',
      sublabel: '10 preguntas',
      count: 10,
      totalSeconds: 15 * 60,
      icon: Zap,
      color: 'border-cyber-blue/40 text-cyber-blue',
      description: 'Repaso veloz de 10 preguntas con explicación inmediata. Ideal para repasar un dominio específico en minutos.',
      badge: 'Ideal para comenzar',
    },
    {
      id: 'standard',
      label: 'Simulacro Estándar',
      sublabel: '25 preguntas',
      count: 25,
      totalSeconds: 37 * 60,
      icon: Layers,
      color: 'border-aws-orange/40 text-aws-orange',
      description: '25 preguntas con distribución proporcional por dominio. Sesión de estudio equilibrada que refleja el peso real del examen.',
      badge: 'Más popular',
    },
    {
      id: 'full',
      label: 'Examen Completo',
      sublabel: `${realQ} preguntas`,
      count: realQ,
      totalSeconds: realMin * 60,
      icon: BarChart3,
      color: 'border-purple-500/40 text-purple-400',
      description: `${realQ} preguntas · ${realMin} min · igual que el examen oficial ${cert.code}. Puntaje mínimo: ${cert.examInfo.passingScore}/1000.`,
    },
  ];
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function getPerformance(certId: string): PerformanceRecord[] {
  try { return JSON.parse(localStorage.getItem(`perf_${certId}`) ?? '[]'); }
  catch { return []; }
}

function savePerformance(certId: string, qs: Question[], ans: (number | null)[]) {
  const existing = getPerformance(certId);
  const map: Record<string, { correct: number; total: number }> = {};
  qs.forEach((q, i) => {
    if (!map[q.domain]) map[q.domain] = { correct: 0, total: 0 };
    map[q.domain].total++;
    if (ans[i] === q.correctIndex) map[q.domain].correct++;
  });
  const now = Date.now();
  const updated = [...existing];
  Object.entries(map).forEach(([domain, stats]) => {
    const idx = updated.findIndex(r => r.certId === certId && r.domain === domain);
    if (idx >= 0) {
      updated[idx] = { ...updated[idx], correct: updated[idx].correct + stats.correct, total: updated[idx].total + stats.total, lastPracticed: now };
    } else {
      updated.push({ certId, domain, ...stats, lastPracticed: now });
    }
  });
  localStorage.setItem(`perf_${certId}`, JSON.stringify(updated));
}

function getWeakDomains(certId: string): string[] {
  return getPerformance(certId)
    .filter(r => r.total >= 2)
    .sort((a, b) => (a.correct / a.total) - (b.correct / b.total))
    .slice(0, 3)
    .map(r => r.domain);
}

/** Generate exactly `count` questions, cycling through the pool if needed */
function generateExamPool(certId: string, count: number): Question[] {
  const pool = getQuestionsByCert(certId);
  if (pool.length === 0) return [];
  if (pool.length >= count) {
    return [...pool].sort(() => Math.random() - 0.5).slice(0, count);
  }
  // Cycle: shuffle multiple times until we reach count
  const result: Question[] = [];
  let shuffled = [...pool].sort(() => Math.random() - 0.5);
  while (result.length < count) {
    const remaining = count - result.length;
    if (remaining >= shuffled.length) {
      result.push(...shuffled);
      shuffled = [...pool].sort(() => Math.random() - 0.5);
    } else {
      result.push(...shuffled.slice(0, remaining));
    }
  }
  return result;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function ExamSimulatorPage({ certId }: { certId: string }) {
  const { goBack, navigate } = useNavigation();
  const cert = getCertById(certId);
  const examSizes = cert ? getExamSizes(cert) : getExamSizes({ examInfo: { questions: 65, duration: 130, passingScore: 720 }, code: '' });

  const [mode, setMode] = useState<ExamMode>('select');
  const [examStyle, setExamStyle] = useState<ExamStyle>('practice');
  const [selectedSize, setSelectedSize] = useState<ExamSizeDef>(examSizes[0]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(0);
  const [aiDots, setAiDots] = useState('');

  const performance = cert ? getPerformance(cert.id) : [];
  const hasHistory = performance.length > 0;
  const allQ = cert ? getQuestionsByCert(cert.id) : [];

  // Timer
  useEffect(() => {
    if (mode !== 'running' || examStyle !== 'timed') return;
    if (timeLeft <= 0) { finishExam(); return; }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  });

  // AI generating
  useEffect(() => {
    if (mode !== 'ai-generating') return;
    const interval = setInterval(() => setAiDots(d => d.length >= 3 ? '' : d + '.'), 400);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      const weak = getWeakDomains(certId);
      const fallback = cert?.domains.map(d => d.name).slice(0, 2) ?? [];
      const targets = weak.length > 0 ? weak : fallback;
      const qs = getAdaptiveQuestions(certId, targets, selectedSize.count);
      const filled = qs.length < selectedSize.count ? generateExamPool(certId, selectedSize.count) : qs;
      startExamWith(filled, 'ai');
    }, 2800);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [mode]);

  function startExamWith(qs: Question[], style: ExamStyle) {
    setQuestions(qs);
    setAnswers(new Array(qs.length).fill(null));
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setFlagged(new Set());
    setExamStyle(style);
    if (style === 'timed') setTimeLeft(selectedSize.totalSeconds);
    setMode('running');
  }

  const finishExam = useCallback(() => {
    if (cert) savePerformance(cert.id, questions, answers);
    setMode('results');
  }, [cert, questions, answers]);

  function handleConfirmAnswer() {
    if (selectedOption === null) return;
    const newAnswers = [...answers];
    newAnswers[currentIndex] = selectedOption;
    setAnswers(newAnswers);
    setShowExplanation(true);
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      finishExam();
    }
  }

  function toggleFlag() {
    setFlagged(prev => {
      const next = new Set(prev);
      if (next.has(currentIndex)) next.delete(currentIndex); else next.add(currentIndex);
      return next;
    });
  }

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  if (!cert) return null;

  const correctCount = answers.filter((a, i) => a === questions[i]?.correctIndex).length;
  const scorePercent = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const passed = scorePercent >= Math.round(cert.examInfo.passingScore / 10);

  // ─── Mode: Select (choose exam size) ─────────────────────────────────────────
  if (mode === 'select' || mode === 'size-select') {
    return (
      <div className="min-h-screen bg-dark-bg text-slate-200 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-8">
            <button onClick={goBack} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" /> Volver
            </button>
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl glass-panel border border-white/10 flex-shrink-0">{cert.icon}</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-aws-orange bg-aws-orange/10 border border-aws-orange/20 px-2 py-0.5 rounded">{cert.code}</span>
                  <span className="text-xs font-mono text-slate-500">{cert.level}</span>
                </div>
                <h1 className="text-2xl font-bold text-white">Simulador de Examen — {cert.title}</h1>
                <p className="text-slate-400 text-sm mt-1">
                  <span className="text-aws-orange font-bold">{allQ.length}</span> preguntas en banco ·
                  Examen real: <span className="text-white font-bold">{cert.examInfo.questions}Q</span> en {cert.examInfo.duration} min · Puntaje mínimo: <span className="text-white font-bold">{cert.examInfo.passingScore}/1000</span>
                </p>
              </div>
            </div>
          </div>

          {/* Step 1: Choose exam size */}
          <div className="mb-8">
            <h2 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-aws-orange text-black text-xs font-bold flex items-center justify-center">1</span>
              Elige el tamaño del examen
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {examSizes.map(size => {
                const Icon = size.icon;
                const isActive = selectedSize.id === size.id;
                const available = Math.min(size.count, Math.max(allQ.length, 10));
                const cycles = allQ.length > 0 && size.count > allQ.length;
                return (
                  <motion.button
                    key={size.id}
                    whileHover={{ y: -2 }}
                    onClick={() => setSelectedSize(size)}
                    className={`relative text-left p-5 rounded-2xl border transition-all ${isActive ? `${size.color} bg-white/[0.04] ring-1 ring-current/30` : 'border-white/10 hover:border-white/20 text-slate-400'}`}
                  >
                    {size.badge && (
                      <span className="absolute top-3 right-3 text-[9px] font-mono font-bold bg-aws-orange/20 border border-aws-orange/30 text-aws-orange px-1.5 py-0.5 rounded">
                        {size.badge}
                      </span>
                    )}
                    <Icon className={`w-6 h-6 mb-3 ${isActive ? '' : 'text-slate-500'}`} />
                    <h3 className={`font-bold text-sm ${isActive ? 'text-white' : 'text-slate-300'}`}>{size.label}</h3>
                    <p className={`text-2xl font-extrabold font-mono my-1 ${isActive ? '' : 'text-slate-400'}`}>{size.sublabel}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{size.description}</p>
                    {cycles && (
                      <p className="text-[10px] text-amber-400/70 mt-2 font-mono">
                        ↻ {allQ.length}Q únicas + rotación para alcanzar {size.count}Q
                      </p>
                    )}
                    {!cycles && (
                      <p className="text-[10px] text-slate-600 mt-2 font-mono">{Math.min(available, allQ.length)} preguntas disponibles</p>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Choose exam style */}
          <div className="mb-8">
            <h2 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-aws-orange text-black text-xs font-bold flex items-center justify-center">2</span>
              Elige el modo de examen
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Practice */}
              <motion.div whileHover={{ y: -2 }} className="glass-panel rounded-2xl p-5 border border-cyber-blue/30 hover:border-cyber-blue/60 transition-all">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyber-blue/10 border border-cyber-blue/20 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-cyber-blue" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-cyber-blue bg-cyber-blue/10 border border-cyber-blue/20 px-2 py-0.5 rounded">Sin límite de tiempo</span>
                    <h3 className="text-sm font-bold text-white mt-1">Modo Práctica</h3>
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Explicación detallada inmediata después de cada respuesta. Aprende mientras practicas. La opción perfecta para estudiar.
                </p>
                <ul className="space-y-1 mb-5">
                  {['Retroalimentación inmediata por pregunta', 'Explicación del porqué de cada respuesta', 'Puedes marcar preguntas para revisar', 'Sin penalización por tiempo'].map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
                      <CheckCircle className="w-3.5 h-3.5 text-cyber-blue flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => startExamWith(generateExamPool(certId, selectedSize.count), 'practice')}
                  className="w-full py-3 rounded-xl bg-cyber-blue/10 border border-cyber-blue/30 hover:border-cyber-blue text-cyber-blue font-bold text-sm transition-all hover:bg-cyber-blue/15 flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" /> Iniciar Práctica — {selectedSize.sublabel}
                </button>
              </motion.div>

              {/* Timed */}
              <motion.div whileHover={{ y: -2 }} className="glass-panel rounded-2xl p-5 border border-aws-orange/30 hover:border-aws-orange/60 transition-all">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-aws-orange/10 border border-aws-orange/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-aws-orange" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-aws-orange bg-aws-orange/10 border border-aws-orange/20 px-2 py-0.5 rounded">
                      {Math.round(selectedSize.totalSeconds / 60)} minutos
                    </span>
                    <h3 className="text-sm font-bold text-white mt-1">Examen Cronometrado</h3>
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Condiciones reales del examen AWS. Tiempo limitado, sin explicaciones durante el examen. Explicaciones solo al final.
                </p>
                <ul className="space-y-1 mb-5">
                  {['Contador de tiempo visible siempre', 'Sin feedback hasta el final', 'Alerta cuando queda 10% del tiempo', 'Resultados y análisis completo al terminar'].map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
                      <CheckCircle className="w-3.5 h-3.5 text-aws-orange flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => startExamWith(generateExamPool(certId, selectedSize.count), 'timed')}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-aws-orange to-amber-500 text-white font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
                >
                  <Clock className="w-4 h-4" /> Iniciar Cronometrado — {selectedSize.sublabel}
                </button>
              </motion.div>

              {/* AI Adaptive */}
              <motion.div whileHover={{ y: -2 }} className={`glass-panel rounded-2xl p-5 border ${hasHistory ? 'border-purple-500/30 hover:border-purple-500/60' : 'border-white/10 opacity-60'} transition-all`}>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <Brain className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${hasHistory ? 'text-purple-400 bg-purple-500/10 border-purple-500/20' : 'text-slate-500 bg-white/5 border-white/10'}`}>
                      {hasHistory ? 'Personalizado para ti' : 'Requiere historial'}
                    </span>
                    <h3 className="text-sm font-bold text-white mt-1">Modo IA Adaptativo</h3>
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {hasHistory
                    ? 'La IA analiza tu historial de respuestas, identifica tus dominios más débiles y genera un examen focalizado en mejorarlos.'
                    : 'Completa al menos un examen primero para que la IA pueda analizar tu perfil y crear exámenes personalizados.'}
                </p>
                {hasHistory && (
                  <div className="mb-4 space-y-2">
                    <p className="text-[10px] font-mono text-slate-500 uppercase">Tu rendimiento actual</p>
                    {performance.slice(0, 3).map(p => (
                      <div key={p.domain} className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-800/80 rounded-full h-1.5">
                          <div className={`h-full rounded-full ${p.correct / p.total >= 0.7 ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${(p.correct / p.total) * 100}%` }} />
                        </div>
                        <span className={`text-[10px] font-mono w-8 text-right ${p.correct / p.total >= 0.7 ? 'text-green-400' : 'text-red-400'}`}>{Math.round((p.correct / p.total) * 100)}%</span>
                      </div>
                    ))}
                  </div>
                )}
                <button
                  onClick={() => hasHistory && setMode('ai-generating')}
                  disabled={!hasHistory}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${hasHistory ? 'bg-purple-500/10 border border-purple-500/30 hover:border-purple-500 text-purple-400 hover:bg-purple-500/15' : 'bg-white/5 border border-white/10 text-slate-600 cursor-not-allowed'}`}
                >
                  <Brain className="w-4 h-4" /> {hasHistory ? `IA Adaptativo — ${selectedSize.sublabel}` : 'Primero completa un examen'}
                </button>
              </motion.div>
            </div>
          </div>

          {/* Sidebar info: domains + performance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {/* Domains */}
            <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
              <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Dominios del Examen Real</h3>
              {cert.domains.map(d => (
                <div key={d.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400 truncate pr-2">{d.name}</span>
                    <span className="text-aws-orange font-mono flex-shrink-0">{d.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-800/80 rounded-full h-1.5">
                    <div className="h-full rounded-full bg-aws-orange/70" style={{ width: `${d.percentage}%` }} />
                  </div>
                </div>
              ))}
              <div className="pt-2 border-t border-white/5 text-xs text-slate-500 space-y-1">
                <p>• Examen real: {cert.examInfo.questions} preguntas · {cert.examInfo.duration} min</p>
                <p>• Puntaje para aprobar: {cert.examInfo.passingScore}/1000 ({Math.round(cert.examInfo.passingScore / 10)}%)</p>
                <p>• Costo: ${cert.examInfo.cost} USD</p>
              </div>
            </div>

            {/* Study tip + course link */}
            <div className="space-y-4">
              {hasHistory && (
                <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Tu Rendimiento por Dominio</h3>
                  {performance.map(p => (
                    <div key={p.domain} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400 truncate pr-2 flex items-center gap-1">
                          {p.correct / p.total < 0.7 && <AlertTriangle className="w-3 h-3 text-amber-400 flex-shrink-0" />}
                          {p.domain.split(' ').slice(0, 3).join(' ')}
                        </span>
                        <span className={`font-mono font-bold ${p.correct / p.total >= 0.7 ? 'text-green-400' : 'text-red-400'}`}>
                          {p.correct}/{p.total} · {Math.round((p.correct / p.total) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-800/80 rounded-full h-1.5">
                        <div className={`h-full rounded-full ${p.correct / p.total >= 0.7 ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${(p.correct / p.total) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
                <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">¿Necesitas estudiar más?</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Accede al curso completo con diagramas de arquitectura, comparativas de servicios y material visual exhaustivo.
                </p>
                <button
                  onClick={() => navigate({ type: 'course', certId })}
                  className="w-full py-2.5 rounded-xl text-xs font-bold border border-white/10 text-slate-300 hover:border-aws-orange/40 hover:text-aws-orange transition-all flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Ver Curso Completo — {cert.title}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── Mode: AI Generating ─────────────────────────────────────────────────────
  if (mode === 'ai-generating') {
    return (
      <div className="min-h-screen bg-dark-bg text-slate-200 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel rounded-2xl p-12 border border-purple-500/30 text-center space-y-6 max-w-md mx-auto"
          style={{ boxShadow: '0 0 60px rgba(168,85,247,0.15)' }}
        >
          <div className="relative w-24 h-24 mx-auto">
            <motion.div className="absolute inset-0 rounded-full border-2 border-purple-500/30" animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} />
            <motion.div className="absolute inset-2 rounded-full border-2 border-t-purple-500 border-transparent" animate={{ rotate: -360 }} transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }} />
            <motion.div className="absolute inset-4 rounded-full border border-aws-orange/30" animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <Brain className="w-8 h-8 text-purple-400" />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">IA Analizando tu Perfil{aiDots}</h3>
            <p className="text-slate-400 text-sm">Generando {selectedSize.sublabel} personalizadas</p>
          </div>
          <div className="space-y-2 text-left">
            {['Analizando historial de respuestas', 'Identificando dominios más débiles', 'Calculando pesos por dominio', 'Seleccionando preguntas objetivo', 'Mezclando con preguntas generales'].map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.45 }} className="flex items-center gap-2.5 text-xs text-slate-500 font-mono">
                <motion.div className="w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
                {step}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // ─── Mode: Running ────────────────────────────────────────────────────────────
  if (mode === 'running') {
    const q = questions[currentIndex];
    if (!q) return null;
    const isCorrect = selectedOption === q.correctIndex;
    const isFlagged = flagged.has(currentIndex);
    const isTimed = examStyle === 'timed';
    const progress = ((currentIndex) / questions.length) * 100;

    return (
      <div className="min-h-screen bg-dark-bg text-slate-200 py-6">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">

          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setMode('select')} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" /> Salir
            </button>
            <div className="flex items-center gap-3">
              {examStyle === 'ai' && (
                <span className="text-xs font-mono bg-purple-500/10 border border-purple-500/30 text-purple-400 px-2 py-1 rounded flex items-center gap-1">
                  <Brain className="w-3 h-3" /> IA Adaptativo
                </span>
              )}
              <span className="text-xs font-mono text-slate-500 hidden sm:block">{selectedSize.label}</span>
              {isTimed ? (
                <div className={`flex items-center gap-1.5 text-sm font-mono font-bold px-3 py-1.5 rounded-lg border ${timeLeft < 60 ? 'text-red-400 border-red-400/30 bg-red-400/10 animate-pulse' : timeLeft < 300 ? 'text-amber-400 border-amber-400/30 bg-amber-400/5' : 'text-aws-orange border-aws-orange/30 bg-aws-orange/5'}`}>
                  <Clock className="w-4 h-4" /> {formatTime(timeLeft)}
                </div>
              ) : (
                <div className="text-xs font-mono text-slate-500 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5">
                  Sin tiempo
                </div>
              )}
              <button onClick={toggleFlag} className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border transition-all ${isFlagged ? 'text-amber-400 border-amber-400/30 bg-amber-400/10' : 'text-slate-400 border-white/10 hover:border-white/20'}`}>
                <Flag className="w-3.5 h-3.5" /> {isFlagged ? 'Marcada' : 'Marcar'}
              </button>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-6 space-y-2">
            <div className="flex justify-between text-xs font-mono text-slate-500">
              <span>PREGUNTA {currentIndex + 1} / {questions.length}</span>
              <span className="text-aws-orange">{Math.round(progress)}% COMPLETADO</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-aws-orange to-amber-400" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
            </div>
            <div className="flex gap-0.5">
              {questions.map((_, idx) => (
                <div key={idx} className={`h-1 flex-1 rounded-sm transition-all ${
                  idx < currentIndex
                    ? answers[idx] === questions[idx].correctIndex ? 'bg-green-500' : 'bg-red-500'
                    : idx === currentIndex ? 'bg-aws-orange' : flagged.has(idx) ? 'bg-amber-500/50' : 'bg-white/10'
                }`} />
              ))}
            </div>
          </div>

          {/* Question card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.18 }}
              className="glass-panel rounded-2xl border border-white/10 overflow-hidden"
            >
              <div className="px-6 pt-6 pb-0">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-mono bg-aws-orange/10 border border-aws-orange/20 text-aws-orange px-2 py-0.5 rounded uppercase tracking-widest">{q.domain}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase ${
                    q.difficulty === 'easy' ? 'text-green-400 bg-green-400/10 border-green-400/20' :
                    q.difficulty === 'medium' ? 'text-amber-400 bg-amber-400/10 border-amber-400/20' :
                    'text-red-400 bg-red-400/10 border-red-400/20'
                  }`}>{q.difficulty}</span>
                </div>
                <h2 className="text-base sm:text-lg font-semibold text-white leading-relaxed mb-6">{q.question}</h2>
              </div>

              <div className="px-6 pb-6 space-y-3">
                {q.options.map((opt, idx) => {
                  let cls = 'border-white/5 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.04]';
                  if (showExplanation) {
                    if (idx === q.correctIndex) cls = 'border-green-500/60 bg-green-500/10 text-green-300';
                    else if (idx === selectedOption) cls = 'border-red-500/60 bg-red-500/10 text-red-300';
                    else cls = 'border-white/5 bg-white/[0.01] text-slate-500';
                  } else if (selectedOption === idx) {
                    cls = 'border-aws-orange/60 bg-aws-orange/10 text-white';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => !showExplanation && setSelectedOption(idx)}
                      disabled={showExplanation}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-150 ${cls} ${showExplanation ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono flex-shrink-0 mt-0.5 border transition-all ${
                          showExplanation && idx === q.correctIndex ? 'bg-green-500 border-green-500 text-black' :
                          showExplanation && idx === selectedOption ? 'bg-red-500 border-red-500 text-white' :
                          selectedOption === idx ? 'bg-aws-orange border-aws-orange text-black' :
                          'border-slate-700 text-slate-500'
                        }`}>{String.fromCharCode(65 + idx)}</span>
                        <span className="text-sm leading-relaxed flex-1">{opt}</span>
                        {showExplanation && idx === q.correctIndex && <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5 ml-auto" />}
                        {showExplanation && idx === selectedOption && idx !== q.correctIndex && <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5 ml-auto" />}
                      </div>
                    </button>
                  );
                })}

                {/* Timed mode: no explanation shown, just next */}
                {!showExplanation && isTimed && (
                  <button
                    onClick={() => {
                      if (selectedOption === null) return;
                      const na = [...answers]; na[currentIndex] = selectedOption; setAnswers(na);
                      if (currentIndex < questions.length - 1) { setCurrentIndex(i => i + 1); setSelectedOption(null); } else finishExam();
                    }}
                    disabled={selectedOption === null}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${selectedOption !== null ? 'bg-gradient-to-r from-aws-orange to-amber-500 text-white shadow-lg shadow-orange-500/25 hover:scale-[1.01]' : 'bg-white/5 text-slate-600 cursor-not-allowed'}`}
                  >
                    {currentIndex < questions.length - 1 ? <>Siguiente <ChevronRight className="w-4 h-4" /></> : <>Finalizar Examen <BarChart3 className="w-4 h-4" /></>}
                  </button>
                )}

                {/* Practice mode: confirm → show explanation → next */}
                {!showExplanation && !isTimed && (
                  <button
                    onClick={handleConfirmAnswer}
                    disabled={selectedOption === null}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${selectedOption !== null ? 'bg-gradient-to-r from-aws-orange to-amber-500 text-white shadow-lg shadow-orange-500/25 hover:scale-[1.01]' : 'bg-white/5 text-slate-600 cursor-not-allowed'}`}
                  >
                    Confirmar Respuesta
                  </button>
                )}

                {showExplanation && (
                  <AnimatePresence>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                      <div className={`flex items-center gap-2 p-3 rounded-lg border ${isCorrect ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                        {isCorrect ? <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" /> : <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />}
                        <span className={`text-sm font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>{isCorrect ? '¡Correcto!' : 'Incorrecto'}</span>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-950/70 border border-white/5">
                        <p className="text-xs font-mono font-bold text-aws-orange uppercase tracking-widest mb-2">Explicación</p>
                        <p className="text-sm text-slate-300 leading-relaxed">{q.explanation}</p>
                      </div>
                      <button
                        onClick={handleNext}
                        className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-aws-orange to-amber-500 text-white shadow-lg shadow-orange-500/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
                      >
                        {currentIndex < questions.length - 1 ? <>Siguiente Pregunta <ChevronRight className="w-4 h-4" /></> : <>Ver Resultados <BarChart3 className="w-4 h-4" /></>}
                      </button>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // ─── Mode: Results ────────────────────────────────────────────────────────────
  if (mode === 'results') {
    const domainResults: Record<string, { correct: number; total: number }> = {};
    questions.forEach((q, i) => {
      if (!domainResults[q.domain]) domainResults[q.domain] = { correct: 0, total: 0 };
      domainResults[q.domain].total++;
      if (answers[i] === q.correctIndex) domainResults[q.domain].correct++;
    });
    const sorted = Object.entries(domainResults).sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total));
    const weakDomains = sorted.filter(([, s]) => s.correct / s.total < 0.7).map(([d]) => d);

    // Scale score to 1000 like real AWS
    const scaledScore = Math.round(100 + (scorePercent / 100) * 900);

    return (
      <div className="min-h-screen bg-dark-bg text-slate-200 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <button onClick={() => setMode('select')} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Nuevo examen
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel rounded-2xl border overflow-hidden mb-6"
            style={{ borderColor: passed ? 'rgba(34,197,94,0.4)' : 'rgba(239,68,68,0.4)', boxShadow: passed ? '0 0 60px rgba(34,197,94,0.1)' : '0 0 60px rgba(239,68,68,0.1)' }}
          >
            <div className="h-1.5" style={{ background: passed ? 'linear-gradient(90deg, #22c55e, transparent)' : 'linear-gradient(90deg, #ef4444, transparent)' }} />

            <div className="p-8">
              {/* Score */}
              <div className="text-center mb-8">
                <div className="text-7xl font-extrabold mb-1" style={{ color: passed ? '#22c55e' : '#ef4444' }}>{scaledScore}</div>
                <div className="text-slate-500 text-sm font-mono mb-3">/ 1000 puntos · {scorePercent}% de respuestas correctas</div>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${passed ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                  {passed ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                  {passed ? `¡Aprobado! Superas el mínimo de ${cert.examInfo.passingScore}` : `No aprobado · Mínimo: ${cert.examInfo.passingScore}/1000`}
                </div>
                <p className="text-slate-500 text-xs mt-2 font-mono">{selectedSize.label} · {cert.code} — {cert.title}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Correctas', value: correctCount, color: 'text-green-400', icon: CheckCircle },
                  { label: 'Incorrectas', value: questions.length - correctCount, color: 'text-red-400', icon: XCircle },
                  { label: 'Total', value: questions.length, color: 'text-slate-300', icon: Target },
                  { label: 'Puntaje', value: scaledScore, color: passed ? 'text-green-400' : 'text-red-400', icon: BarChart3 },
                ].map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                      <Icon className={`w-5 h-5 mx-auto mb-2 ${s.color}`} />
                      <p className={`text-xl font-extrabold ${s.color}`}>{s.value}</p>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">{s.label}</p>
                    </div>
                  );
                })}
              </div>

              {/* Domain breakdown */}
              <div className="space-y-3 mb-6">
                <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest">Rendimiento por Dominio</h3>
                {sorted.map(([domain, stats]) => {
                  const pct = Math.round((stats.correct / stats.total) * 100);
                  const weak = pct < 70;
                  return (
                    <div key={domain} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400 flex items-center gap-1">
                          {weak && <AlertTriangle className="w-3 h-3 text-amber-400" />}
                          {domain}
                        </span>
                        <span className={`font-mono font-bold ${weak ? 'text-red-400' : 'text-green-400'}`}>{stats.correct}/{stats.total} · {pct}%</span>
                      </div>
                      <div className="w-full bg-slate-800/80 rounded-full h-2">
                        <motion.div
                          className={`h-full rounded-full ${weak ? 'bg-red-500' : 'bg-green-500'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Review wrong answers (practice mode only) */}
              {examStyle === 'practice' && questions.some((q, i) => answers[i] !== q.correctIndex) && (
                <div className="mb-6 space-y-3">
                  <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest">Repaso de Respuestas Incorrectas</h3>
                  {questions.map((q, i) => {
                    if (answers[i] === q.correctIndex) return null;
                    return (
                      <div key={i} className="p-4 rounded-xl bg-red-500/5 border border-red-500/20 space-y-2">
                        <p className="text-xs font-mono text-red-400">Pregunta {i + 1} — {q.domain}</p>
                        <p className="text-sm text-slate-300 leading-snug">{q.question}</p>
                        <div className="space-y-1">
                          <p className="text-xs text-red-400 flex items-center gap-1.5"><XCircle className="w-3 h-3" /> Tu respuesta: {q.options[answers[i] ?? 0]}</p>
                          <p className="text-xs text-green-400 flex items-center gap-1.5"><CheckCircle className="w-3 h-3" /> Correcta: {q.options[q.correctIndex]}</p>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed border-t border-white/5 pt-2">{q.explanation}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* AI tip */}
              {weakDomains.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                  className="mb-6 p-4 rounded-xl bg-purple-500/5 border border-purple-500/20"
                >
                  <div className="flex items-start gap-3">
                    <Brain className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-purple-300 mb-1">Recomendación IA</p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Tus áreas débiles son: <strong className="text-purple-300">{weakDomains.slice(0, 2).join(', ')}</strong>.
                        El próximo examen en Modo IA Adaptativo se enfocará automáticamente en estas áreas.
                        También puedes revisar el <button onClick={() => navigate({ type: 'course', certId })} className="text-aws-orange underline">curso completo</button> para reforzar estos dominios.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button onClick={() => setMode('select')} className="py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-aws-orange to-amber-500 text-white shadow-lg shadow-orange-500/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2">
                  <RotateCcw className="w-4 h-4" /> Nuevo Examen
                </button>
                <button onClick={() => hasHistory && setMode('ai-generating')} disabled={!hasHistory}
                  className="py-3.5 rounded-xl font-bold text-sm border border-purple-500/30 text-purple-400 hover:border-purple-500 hover:bg-purple-500/5 transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed">
                  <Brain className="w-4 h-4" /> Examen IA Adaptativo
                </button>
                <button onClick={() => navigate({ type: 'course', certId })} className="py-3.5 rounded-xl font-bold text-sm border border-white/10 text-slate-300 hover:border-white/25 hover:text-white transition-all flex items-center justify-center gap-2">
                  <BookOpen className="w-4 h-4" /> Ver Curso
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return null;
}
