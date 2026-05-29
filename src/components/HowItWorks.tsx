import { motion } from 'framer-motion';
import { Cpu, BookOpen, Target, Trophy } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Diagnóstico IA',
    desc: 'Completa el Path Finder quiz en 60 segundos. Nuestra IA analiza tu perfil y genera un roadmap de certificación completamente personalizado.',
    icon: Cpu,
    color: '#ff9900',
    bg: 'rgba(255,153,0,0.08)',
    border: 'rgba(255,153,0,0.25)',
    glow: 'rgba(255,153,0,0.2)',
  },
  {
    step: '02',
    title: 'Estudia a tu Ritmo',
    desc: 'Accede a notas de alto rendimiento, laboratorios interactivos, flashcards y videos cortos. Todo organizado en el orden exacto que necesitas.',
    icon: BookOpen,
    color: '#00d2ff',
    bg: 'rgba(0,210,255,0.08)',
    border: 'rgba(0,210,255,0.25)',
    glow: 'rgba(0,210,255,0.2)',
  },
  {
    step: '03',
    title: 'Practica & Simula',
    desc: 'Exámenes simulados con el mismo formato y timing del examen oficial AWS. Recibe análisis detallado de tus áreas débiles y mejora dominio por dominio.',
    icon: Target,
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.08)',
    border: 'rgba(34,197,94,0.25)',
    glow: 'rgba(34,197,94,0.2)',
  },
  {
    step: '04',
    title: 'Certifícate & Crece',
    desc: 'Obtén tu certificación AWS oficial y desbloquea nuevas oportunidades laborales. Salarios promedio 35% más altos en los primeros 6 meses.',
    icon: Trophy,
    color: '#a855f7',
    bg: 'rgba(168,85,247,0.08)',
    border: 'rgba(168,85,247,0.25)',
    glow: 'rgba(168,85,247,0.2)',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 tech-dots pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] glow-radial-orange opacity-20 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-aws-orange/30 bg-aws-orange/5 text-aws-orange text-xs font-semibold uppercase tracking-widest text-glow-orange">
            <Cpu className="w-3.5 h-3.5" />
            Proceso Simple
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Cómo Funciona AWS.NEXUS
          </h2>
          <p className="text-slate-400">
            Cuatro pasos para pasar de cero a certificado. Sin complicaciones, sin contenido irrelevante.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Icon circle */}
                  <div className="relative mb-6">
                    {/* Outer glow ring */}
                    <div
                      className="absolute inset-0 rounded-full blur-md group-hover:blur-lg transition-all duration-300"
                      style={{ background: step.glow, transform: 'scale(1.3)' }}
                    />
                    <div
                      className="relative w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ background: step.bg, border: `2px solid ${step.border}` }}
                    >
                      <StepIcon className="w-7 h-7" style={{ color: step.color } as React.CSSProperties} />
                    </div>
                    {/* Step number badge */}
                    <div
                      className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold font-mono text-black"
                      style={{ background: step.color }}
                    >
                      {step.step}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-aws-orange transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-[220px]">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
