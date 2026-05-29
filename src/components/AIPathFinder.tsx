import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ChevronRight, RotateCcw, Award, Clock, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';

interface Answer {
  experience: string;
  goal: string;
  hours: string;
  area: string;
}

interface Recommendation {
  cert: string;
  code: string;
  level: string;
  weeks: string;
  salary: string;
  match: number;
  color: string;
  desc: string;
  nextStep: string;
}

const questions = [
  {
    id: 'experience',
    label: '¿Cuánta experiencia tienes en cloud / AWS?',
    options: [
      { value: 'none', label: 'Ninguna', sub: 'Soy completamente nuevo en cloud' },
      { value: 'basic', label: '1-2 años', sub: 'Uso lo básico, conozco algunos servicios' },
      { value: 'solid', label: '3-5 años', sub: 'Tengo experiencia sólida en infraestructura' },
      { value: 'expert', label: '5+ años', sub: 'Arquitecto o senior con dominio profundo' },
    ],
  },
  {
    id: 'goal',
    label: '¿Cuál es tu meta principal?',
    options: [
      { value: 'first-job', label: 'Primer trabajo cloud', sub: 'Entrar al mercado tech / cloud' },
      { value: 'promotion', label: 'Subir de cargo o sueldo', sub: 'Crecer dentro de mi empresa actual' },
      { value: 'switch', label: 'Cambiar de área', sub: 'Vengo de dev, QA, o sistemas' },
      { value: 'skills', label: 'Fortalecer habilidades', sub: 'Ya trabajo en cloud, quiero validarlo' },
    ],
  },
  {
    id: 'hours',
    label: '¿Cuántas horas por semana puedes dedicar?',
    options: [
      { value: 'low', label: '5-10 horas', sub: 'Estudio a tiempo parcial' },
      { value: 'medium', label: '10-20 horas', sub: 'Me lo tomo en serio' },
      { value: 'high', label: '20+ horas', sub: 'Modo intensivo, quiero certificarme rápido' },
    ],
  },
  {
    id: 'area',
    label: '¿Qué área te apasiona más?',
    options: [
      { value: 'infra', label: 'Infraestructura & Arquitectura', sub: 'VPC, EC2, S3, RDS, alta disponibilidad' },
      { value: 'dev', label: 'Desarrollo & Serverless', sub: 'Lambda, API Gateway, DynamoDB, CI/CD' },
      { value: 'security', label: 'Seguridad & Compliance', sub: 'IAM, KMS, GuardDuty, WAF, Shield' },
      { value: 'devops', label: 'DevOps & Automatización', sub: 'CodePipeline, Terraform, CloudFormation' },
      { value: 'ai', label: 'IA & Machine Learning', sub: 'Bedrock, SageMaker, Foundation Models' },
    ],
  },
];

function getRecommendation(answers: Answer): Recommendation {
  const { experience, area } = answers;

  if (experience === 'none') {
    return {
      cert: 'AWS Cloud Practitioner',
      code: 'CLF-C02',
      level: 'Foundational',
      weeks: '2-3 semanas',
      salary: '$50k - $75k',
      match: 97,
      color: '#64748b',
      desc: 'Perfecta para construir fundamentos sólidos de cloud antes de especializarse. Sin requisitos previos.',
      nextStep: 'Completar y luego pasar a SAA-C03',
    };
  }

  if (area === 'ai') {
    return {
      cert: 'AWS AI Practitioner',
      code: 'AIF-C01',
      level: 'Foundational',
      weeks: '3-4 semanas',
      salary: '$85k - $130k',
      match: 94,
      color: '#22c55e',
      desc: 'El path más hot de 2024. Domina Bedrock, SageMaker y Generative AI sobre AWS.',
      nextStep: 'Complementar con SAA-C03 para maximizar valor',
    };
  }

  if (area === 'security') {
    return {
      cert: 'AWS Security Specialty',
      code: 'SCS-C02',
      level: 'Specialty',
      weeks: '8-10 semanas',
      salary: '$105k - $155k',
      match: 91,
      color: '#a855f7',
      desc: 'Una de las certificaciones mejor pagadas. Domina KMS, GuardDuty, Security Hub y compliance.',
      nextStep: 'Requiere SAA-C03 como prerequisito recomendado',
    };
  }

  if (area === 'devops' && experience !== 'basic') {
    return {
      cert: 'AWS DevOps Engineer Professional',
      code: 'DOP-C02',
      level: 'Professional',
      weeks: '12-16 semanas',
      salary: '$130k - $185k',
      match: 89,
      color: '#ef4444',
      desc: 'El nivel más avanzado de AWS. Automatización total, SDLC, CodePipeline, organizaciones.',
      nextStep: 'Requiere SAA-C03 o DVA-C02 como base',
    };
  }

  if (area === 'dev') {
    return {
      cert: 'AWS Developer Associate',
      code: 'DVA-C02',
      level: 'Associate',
      weeks: '4-6 semanas',
      salary: '$90k - $135k',
      match: 93,
      color: '#3b82f6',
      desc: 'Ideal si vienes del mundo de desarrollo. Lambda, API Gateway, DynamoDB, CI/CD nativo en AWS.',
      nextStep: 'Complementar con SAA-C03 para perfil completo',
    };
  }

  if (experience === 'expert') {
    return {
      cert: 'AWS DevOps Engineer Professional',
      code: 'DOP-C02',
      level: 'Professional',
      weeks: '10-14 semanas',
      salary: '$130k - $185k',
      match: 88,
      color: '#ef4444',
      desc: 'Con tu experiencia, el DOP-C02 es el paso natural. Máximo reconocimiento y salario.',
      nextStep: 'Paralelamente considera Security Specialty',
    };
  }

  return {
    cert: 'AWS Solutions Architect Associate',
    code: 'SAA-C03',
    level: 'Associate',
    weeks: '6-8 semanas',
    salary: '$95k - $145k',
    match: 96,
    color: '#ff9900',
    desc: 'La certificación AWS más valorada del mercado. Abre puertas en cualquier empresa que use cloud.',
    nextStep: 'El punto de entrada ideal para el resto de paths',
  };
}

export default function AIPathFinder() {
  const [step, setStep] = useState(0); // 0=intro, 1-4=questions, 5=computing, 6=result
  const [answers, setAnswers] = useState<Partial<Answer>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<Recommendation | null>(null);
  const [computingDots, setComputingDots] = useState('');

  const currentQuestion = questions[step - 1];
  const progress = step <= 4 ? (step / 4) * 100 : 100;

  useEffect(() => {
    if (step !== 5) return;
    const interval = setInterval(() => {
      setComputingDots(d => d.length >= 3 ? '' : d + '.');
    }, 400);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      const rec = getRecommendation(answers as Answer);
      setResult(rec);
      setStep(6);
    }, 2200);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [step, answers]);

  function handleNext() {
    if (!selected) return;
    const key = currentQuestion.id as keyof Answer;
    const newAnswers = { ...answers, [key]: selected };
    setAnswers(newAnswers);
    setSelected(null);
    if (step < 4) {
      setStep(step + 1);
    } else {
      setStep(5);
    }
  }

  function handleReset() {
    setStep(0);
    setAnswers({});
    setSelected(null);
    setResult(null);
  }

  return (
    <section id="path-finder" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] glow-radial-orange opacity-30 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-aws-orange/30 bg-aws-orange/5 text-aws-orange text-xs font-semibold uppercase tracking-widest text-glow-orange">
            <Brain className="w-3.5 h-3.5" />
            NEXUS AI
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            ¿Qué Certificación AWS Es Para Ti?
          </h2>
          <p className="text-slate-400">
            Responde 4 preguntas. Nuestra IA analiza tu perfil y te recomienda el path exacto con mayor probabilidad de éxito.
          </p>
        </div>

        {/* Card */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">

            {/* ─── INTRO ─── */}
            {step === 0 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass-panel rounded-2xl p-8 text-center space-y-6 border border-white/10"
              >
                <div className="w-20 h-20 rounded-2xl bg-aws-orange/10 border border-aws-orange/30 flex items-center justify-center mx-auto">
                  <Sparkles className="w-10 h-10 text-aws-orange" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-white">NEXUS AI Path Finder</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    4 preguntas · 60 segundos · recomendación personalizada con plan de estudio estimado.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { label: '7 Paths', sub: 'analizados' },
                    { label: '60 seg', sub: 'diagnóstico' },
                    { label: '94%', sub: 'precisión' },
                  ].map((s, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-lg font-extrabold text-aws-orange">{s.label}</p>
                      <p className="text-[11px] text-slate-500">{s.sub}</p>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-aws-orange to-amber-500 text-white font-bold text-sm shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  Iniciar Diagnóstico →
                </button>
              </motion.div>
            )}

            {/* ─── QUESTIONS ─── */}
            {step >= 1 && step <= 4 && (
              <motion.div
                key={`q-${step}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="glass-panel rounded-2xl p-8 border border-white/10 space-y-6"
              >
                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-500">
                    <span>PREGUNTA {step} DE 4</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5">
                    <motion.div
                      className="h-1.5 rounded-full bg-gradient-to-r from-aws-orange to-amber-400"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white">{currentQuestion.label}</h3>

                <div className="space-y-3">
                  {currentQuestion.options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSelected(opt.value)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-150 ${
                        selected === opt.value
                          ? 'border-aws-orange/60 bg-aws-orange/10 text-white'
                          : 'border-white/5 bg-white/[0.02] text-slate-300 hover:border-white/15 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                          selected === opt.value ? 'border-aws-orange' : 'border-slate-600'
                        }`}>
                          {selected === opt.value && (
                            <div className="w-2 h-2 rounded-full bg-aws-orange" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{opt.label}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{opt.sub}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex gap-3">
                  {step > 1 && (
                    <button
                      onClick={() => { setStep(step - 1); setSelected(null); }}
                      className="px-4 py-3 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all text-sm"
                    >
                      ← Atrás
                    </button>
                  )}
                  <button
                    onClick={handleNext}
                    disabled={!selected}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                      selected
                        ? 'bg-gradient-to-r from-aws-orange to-amber-500 text-white shadow-lg shadow-orange-500/25 hover:scale-[1.01]'
                        : 'bg-white/5 text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    {step < 4 ? 'Siguiente' : 'Ver Mi Recomendación'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ─── COMPUTING ─── */}
            {step === 5 && (
              <motion.div
                key="computing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-panel rounded-2xl p-12 border border-white/10 text-center space-y-6"
              >
                <div className="relative w-20 h-20 mx-auto">
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-aws-orange/30"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute inset-2 rounded-full border-2 border-t-aws-orange border-transparent"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Brain className="w-8 h-8 text-aws-orange" />
                  </div>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">Analizando tu perfil{computingDots}</p>
                  <p className="text-slate-500 text-sm mt-1">Evaluando 7 paths de certificación</p>
                </div>
                <div className="space-y-2 text-left max-w-xs mx-auto">
                  {['Experiencia cloud', 'Meta laboral', 'Disponibilidad', 'Área de interés'].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.3 }}
                      className="flex items-center gap-2 text-xs text-slate-500 font-mono"
                    >
                      <motion.div
                        className="w-1.5 h-1.5 rounded-full bg-aws-orange"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                      {item} → procesado
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ─── RESULT ─── */}
            {step === 6 && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="glass-panel rounded-2xl border border-white/10 overflow-hidden"
                style={{ boxShadow: `0 0 60px ${result.color}25` }}
              >
                {/* Top bar */}
                <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${result.color}, transparent)` }} />

                <div className="p-8 space-y-6">
                  {/* Match score */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-aws-orange" />
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Tu Recomendación IA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 font-mono">COINCIDENCIA:</span>
                      <span className="text-sm font-extrabold" style={{ color: result.color }}>{result.match}%</span>
                    </div>
                  </div>

                  {/* Cert name */}
                  <div>
                    <div
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold font-mono mb-2"
                      style={{ background: result.color + '15', color: result.color, border: `1px solid ${result.color}30` }}
                    >
                      {result.level.toUpperCase()} · {result.code}
                    </div>
                    <h3 className="text-2xl font-extrabold text-white">{result.cert}</h3>
                    <p className="text-slate-400 text-sm mt-2 leading-relaxed">{result.desc}</p>
                  </div>

                  {/* Match bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono text-slate-500">
                      <span>COMPATIBILIDAD CON TU PERFIL</span>
                      <span style={{ color: result.color }}>{result.match}%</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2">
                      <motion.div
                        className="h-2 rounded-full"
                        style={{ background: `linear-gradient(90deg, ${result.color}, ${result.color}80)` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${result.match}%` }}
                        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { icon: Clock, label: 'Tiempo', value: result.weeks },
                      { icon: TrendingUp, label: 'Salario', value: result.salary },
                      { icon: Award, label: 'Nivel', value: result.level },
                    ].map((s, i) => {
                      const Icon = s.icon;
                      return (
                        <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                          <Icon className="w-4 h-4 mx-auto mb-1.5 text-slate-400" />
                          <p className="text-[10px] text-slate-500 font-mono uppercase">{s.label}</p>
                          <p className="text-xs font-bold text-white mt-0.5">{s.value}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Next step hint */}
                  <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-400">
                    <span className="font-mono text-aws-orange">CONSEJO PRO:</span> {result.nextStep}
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="#roadmaps"
                      className="flex-1 py-3.5 rounded-xl font-bold text-sm text-center text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                      style={{ background: `linear-gradient(135deg, ${result.color}, ${result.color}cc)`, boxShadow: `0 8px 24px ${result.color}30` }}
                    >
                      Ver Roadmap
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#pricing"
                      className="flex-1 py-3.5 rounded-xl font-bold text-sm text-center border border-white/15 text-white hover:border-white/30 hover:bg-white/5 transition-all"
                    >
                      Ver Planes
                    </a>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors py-2"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Repetir diagnóstico
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
