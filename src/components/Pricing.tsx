import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Shield, Star, Rocket, Lock, type LucideIcon } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  badge?: string;
  badgeStyle?: string;
  accentFrom: string;
  accentTo: string;
  accentShadow: string;
  icon: LucideIcon;
  highlights: string[];
  features: string[];
  cta: string;
  ctaClass: string;
  popular?: boolean;
}

const CARD_HEIGHT = 480;
const POPULAR_HEIGHT = 520;

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 'Gratis',
    period: 'Para siempre',
    tagline: 'Empieza tu viaje cloud sin costo.',
    accentFrom: '#64748b',
    accentTo: '#475569',
    accentShadow: 'rgba(100,116,139,0.2)',
    icon: Lock,
    highlights: [
      '2 exámenes de práctica / mes',
      'Roadmap Cloud Practitioner',
      'Acceso a comunidad Discord',
    ],
    features: [
      '2 exámenes de práctica por mes',
      'Roadmap CLF-C02 completo',
      'Comunidad Discord exclusiva',
      'Notas de estudio básicas',
      'News ticker de AWS',
      'Interfaz responsive',
      'Seguimiento de progreso',
    ],
    cta: 'Comenzar Gratis',
    ctaClass: 'border border-white/25 hover:border-white/50 text-white hover:bg-white/5',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$29',
    period: '/ mes',
    tagline: 'Todo lo que necesitas para certificarte.',
    badge: '⭐ Más Popular',
    badgeStyle: 'bg-gradient-to-r from-aws-orange to-amber-400 text-black',
    accentFrom: '#ff9900',
    accentTo: '#f59e0b',
    accentShadow: 'rgba(255,153,0,0.3)',
    icon: Star,
    highlights: [
      'Todos los 7 Paths de Certificación',
      'Exámenes ilimitados de práctica',
      'Asistente IA de Estudio',
    ],
    features: [
      'Todos los 7 paths de certificación AWS',
      'Exámenes simulados ilimitados',
      'Asistente IA entrenado en docs AWS',
      'Laboratorios sandbox hands-on',
      'Mazos de flashcards (500+ tarjetas)',
      'Reportes de análisis por dominio',
      'Tips y cheatsheets de examen',
      'Soporte prioritario en comunidad',
    ],
    cta: 'Prueba 7 Días Gratis',
    ctaClass: 'bg-gradient-to-r from-aws-orange to-amber-500 text-white font-bold',
    popular: true,
  },
  {
    id: 'expert',
    name: 'Expert Bundle',
    price: '$59',
    period: '/ mes',
    tagline: 'Mentoría real, resultados reales.',
    badge: '🚀 Mejor Valor',
    badgeStyle: 'bg-gradient-to-r from-cyber-blue to-indigo-500 text-white',
    accentFrom: '#00d2ff',
    accentTo: '#6366f1',
    accentShadow: 'rgba(0,210,255,0.25)',
    icon: Rocket,
    highlights: [
      'Todo lo de Pro incluido',
      'Mentoría en vivo semanal',
      '2 sesiones 1-on-1 / mes',
    ],
    features: [
      'Todo lo incluido en Pro',
      'Sesiones grupales en vivo semanales',
      '2 llamadas de mentoría privada / mes',
      'Coaching de carrera personalizado',
      'Revisión de CV y LinkedIn',
      'Simulación de entrevistas técnicas',
      'Asistencia para colocación laboral',
      'Comunidad Expert exclusiva',
    ],
    cta: 'Desbloquear Acceso Expert',
    ctaClass: 'bg-gradient-to-r from-cyber-blue to-indigo-500 text-white font-bold',
  },
];

export default function Pricing() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [clicked, setClicked] = useState<string | null>(null);

  const isFlipped = (id: string) => hovered === id || clicked === id;

  return (
    <section id="pricing" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] glow-radial-orange opacity-25 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-aws-orange/30 bg-aws-orange/5 text-aws-orange text-xs font-semibold uppercase tracking-widest text-glow-orange">
            <Zap className="w-3.5 h-3.5" />
            Planes de Inversión
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Invierte en Tu Carrera Cloud
          </h2>
          <p className="text-slate-400">
            Elige el plan que va con tu ambición. Cada tier está diseñado para certificarte más rápido y conseguir mejores oportunidades laborales.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, idx) => {
            const PlanIcon = plan.icon;
            const flipped = isFlipped(plan.id);
            const cardH = plan.popular ? POPULAR_HEIGHT : CARD_HEIGHT;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`relative ${plan.popular ? 'md:-mt-6' : ''}`}
                style={{ perspective: '1000px', height: `${cardH}px` }}
                onMouseEnter={() => setHovered(plan.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setClicked(clicked === plan.id ? null : plan.id)}
              >
                {/* Badge above card */}
                {plan.badge && (
                  <div
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg whitespace-nowrap pointer-events-none ${plan.badgeStyle}`}
                  >
                    {plan.badge}
                  </div>
                )}

                {/* Popular glow behind card */}
                {plan.popular && (
                  <div
                    className="absolute -inset-1 rounded-2xl pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${plan.accentFrom}40, ${plan.accentTo}20)`,
                      filter: 'blur(12px)',
                      zIndex: 0,
                    }}
                  />
                )}

                {/* Flip wrapper */}
                <motion.div
                  style={{
                    transformStyle: 'preserve-3d',
                    width: '100%',
                    height: '100%',
                    position: 'relative',
                    zIndex: 1,
                  }}
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{ duration: 0.55, type: 'spring', stiffness: 130, damping: 20 }}
                >

                  {/* ─── FRONT ─── */}
                  <div
                    className="absolute inset-0 glass-panel rounded-2xl flex flex-col p-7 overflow-hidden"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      boxShadow: plan.popular ? `0 0 40px ${plan.accentShadow}` : undefined,
                    }}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                      style={{ background: `linear-gradient(90deg, ${plan.accentFrom}, ${plan.accentTo})` }}
                    />

                    {/* Icon + name */}
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: plan.accentFrom + '20', border: `1px solid ${plan.accentFrom}40` }}
                      >
                        <div style={{ color: plan.accentFrom }}><PlanIcon className="w-5 h-5" /></div>
                      </div>
                      <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
                    </div>

                    {/* Price */}
                    <div className="mb-5">
                      <div className="flex items-end gap-1.5">
                        <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                        <span className="text-slate-400 text-sm mb-1">{plan.period}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{plan.tagline}</p>
                    </div>

                    <div className="border-t border-white/5 mb-5" />

                    {/* Key highlights */}
                    <ul className="space-y-3 flex-1">
                      {plan.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-sm text-slate-300">
                          <div
                            className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: plan.accentFrom + '25' }}
                          >
                            <Check className="w-2.5 h-2.5" style={{ color: plan.accentFrom } as React.CSSProperties} />
                          </div>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <p className="text-center text-[10px] font-mono text-slate-600 mt-5 tracking-widest">
                      HOVER PARA VER TODO →
                    </p>
                  </div>

                  {/* ─── BACK ─── */}
                  <div
                    className="absolute inset-0 glass-panel rounded-2xl flex flex-col p-7 overflow-hidden"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      boxShadow: `0 0 50px ${plan.accentShadow}`,
                      border: `1px solid ${plan.accentFrom}30`,
                    }}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                      style={{ background: `linear-gradient(90deg, ${plan.accentFrom}, ${plan.accentTo})` }}
                    />

                    {/* Compact header */}
                    <div className="mb-4">
                      <h3 className="text-lg font-extrabold text-white">{plan.name}</h3>
                      <p className="text-sm font-bold mt-0.5" style={{ color: plan.accentFrom }}>
                        {plan.price}{' '}
                        <span className="text-slate-400 font-normal text-xs">{plan.period}</span>
                      </p>
                    </div>

                    {/* Full feature list */}
                    <ul className="space-y-2.5 flex-1 overflow-hidden">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <div
                            className="w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ background: plan.accentFrom + '20' }}
                          >
                            <Check className="w-2 h-2" style={{ color: plan.accentFrom } as React.CSSProperties} />
                          </div>
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <button
                      className={`w-full mt-5 py-3 rounded-xl text-sm transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-lg ${plan.ctaClass}`}
                      style={{ boxShadow: `0 8px 24px ${plan.accentShadow}` }}
                    >
                      {plan.cta}
                    </button>
                  </div>

                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantee bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500"
        >
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-500" />
            <span>Garantía de devolución 14 días · Sin preguntas</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-aws-orange" />
            <span>Acceso inmediato después del pago</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-cyber-blue" />
            <span>Cancela en cualquier momento</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
