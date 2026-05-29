import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Monitor, Brain, ShieldCheck, Route, Users, GitFork,
  ArrowRight, type LucideIcon,
} from 'lucide-react';

interface FeatureItem {
  title: string;
  teaser: string;
  desc: string;
  icon: LucideIcon;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  accentShadow: string;
  cta: string;
}

const features: FeatureItem[] = [
  {
    title: 'Sandbox Labs Interactivos',
    teaser: 'Despliega servicios AWS reales en entornos aislados.',
    desc: 'Configura stacks en vivo dentro de nuestros sandboxes monitoreados. Sin riesgo de credenciales ni sorpresas en tu factura. Aprende haciendo desde el día uno.',
    icon: Monitor,
    accentColor: '#ff9900',
    accentBg: 'rgba(255,153,0,0.08)',
    accentBorder: 'rgba(255,153,0,0.25)',
    accentShadow: 'rgba(255,153,0,0.2)',
    cta: 'Explorar Labs',
  },
  {
    title: 'Asistente IA de Estudio',
    teaser: 'IA entrenada en documentación oficial de AWS.',
    desc: 'Obtén explicaciones profundas al instante, resúmenes personalizados y generadores de quiz automáticos. Como tener un arquitecto de AWS a tu lado 24/7.',
    icon: Brain,
    accentColor: '#00d2ff',
    accentBg: 'rgba(0,210,255,0.08)',
    accentBorder: 'rgba(0,210,255,0.25)',
    accentShadow: 'rgba(0,210,255,0.2)',
    cta: 'Probar el Asistente',
  },
  {
    title: 'Simulaciones de Examen Reales',
    teaser: 'Replica exactamente el ambiente del examen AWS.',
    desc: 'Sesiones cronometradas, umbrales de aprobación y puntuaciones escaladas reales. Obtén análisis por dominio para identificar tus debilidades antes del examen oficial.',
    icon: ShieldCheck,
    accentColor: '#22c55e',
    accentBg: 'rgba(34,197,94,0.08)',
    accentBorder: 'rgba(34,197,94,0.25)',
    accentShadow: 'rgba(34,197,94,0.2)',
    cta: 'Ver Simulaciones',
  },
  {
    title: 'Roadmaps de Carrera Personalizados',
    teaser: 'De principiante a arquitecto cloud en pasos claros.',
    desc: 'Traza tu camino ingresando tus metas laborales. Recibe sugerencias de curriculum personalizadas, timelines realistas y consejos de certificación en orden.',
    icon: Route,
    accentColor: '#a855f7',
    accentBg: 'rgba(168,85,247,0.08)',
    accentBorder: 'rgba(168,85,247,0.25)',
    accentShadow: 'rgba(168,85,247,0.2)',
    cta: 'Ver Roadmaps',
  },
  {
    title: 'Proyectos DevOps & GitOps',
    teaser: 'Proyectos reales para tu portafolio profesional.',
    desc: 'Escribe configuraciones Terraform, construye contenedores Docker y despliega entornos ECS activos. Proyectos listos para mostrar en LinkedIn y entrevistas técnicas.',
    icon: GitFork,
    accentColor: '#ec4899',
    accentBg: 'rgba(236,72,153,0.08)',
    accentBorder: 'rgba(236,72,153,0.25)',
    accentShadow: 'rgba(236,72,153,0.2)',
    cta: 'Ver Proyectos',
  },
  {
    title: 'Comunidad & Soporte Activo',
    teaser: 'Aprende con miles de engineers certificados.',
    desc: 'Comparte ideas y revisa trabajos con otros estudiantes. Participa en standups diarios y sesiones de estudio en vivo lideradas por arquitectos cloud certificados.',
    icon: Users,
    accentColor: '#06b6d4',
    accentBg: 'rgba(6,182,212,0.08)',
    accentBorder: 'rgba(6,182,212,0.25)',
    accentShadow: 'rgba(6,182,212,0.2)',
    cta: 'Unirse a la Comunidad',
  },
];

export default function Features() {
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section id="portal" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] glow-radial-blue opacity-30 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 text-cyber-blue text-xs font-semibold uppercase tracking-widest text-glow-blue">
            <Monitor className="w-3.5 h-3.5" />
            Capacidades Core
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Diseñado para la Excelencia Cloud
          </h2>
          <p className="text-slate-400">
            Una suite de aprendizaje premium que replica condiciones reales de ingeniería y maximiza tu tasa de éxito en certificaciones AWS.
          </p>
        </div>

        {/* Features Grid — Flip Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const FeatureIcon = feature.icon;
            const isFlipped = flipped === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className={`flip-card ${isFlipped ? 'flipped' : ''}`}
                style={{ minHeight: '220px' }}
                onMouseEnter={() => setFlipped(idx)}
                onMouseLeave={() => setFlipped(null)}
                onClick={() => setFlipped(isFlipped ? null : idx)}
              >
                <div className="flip-card-inner rounded-2xl" style={{ height: '100%', minHeight: '220px' }}>

                  {/* ─── FRONT ─── */}
                  <div
                    className="flip-card-front glass-panel rounded-2xl p-6 flex flex-col gap-4 border border-white/10 relative overflow-hidden"
                    style={{ boxShadow: isFlipped ? `0 0 30px ${feature.accentShadow}` : undefined }}
                  >
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: feature.accentBg, border: `1px solid ${feature.accentBorder}` }}
                    >
                      <FeatureIcon className="w-6 h-6" style={{ color: feature.accentColor }} />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-base font-bold text-white leading-snug">{feature.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{feature.teaser}</p>
                    </div>

                    <p className="text-[10px] font-mono text-slate-600 mt-auto tracking-widest">HOVER PARA DETALLE →</p>
                  </div>

                  {/* ─── BACK ─── */}
                  <div
                    className="flip-card-back glass-panel rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden"
                    style={{
                      border: `1px solid ${feature.accentBorder}`,
                      boxShadow: `0 0 30px ${feature.accentShadow}`,
                    }}
                  >
                    {/* Glow accent */}
                    <div
                      className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                      style={{ background: `linear-gradient(90deg, ${feature.accentColor}, transparent)` }}
                    />

                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: feature.accentBg, border: `1px solid ${feature.accentBorder}` }}
                    >
                      <FeatureIcon className="w-5 h-5" style={{ color: feature.accentColor }} />
                    </div>

                    <div className="space-y-2 flex-1">
                      <h3 className="text-sm font-bold text-white">{feature.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{feature.desc}</p>
                    </div>

                    <a
                      href="#pricing"
                      className="flex items-center gap-1.5 text-xs font-semibold font-mono transition-all"
                      style={{ color: feature.accentColor }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {feature.cta}
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
