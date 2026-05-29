import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos Mendoza',
    role: 'Cloud Engineer',
    company: 'Amazon',
    cert: 'SAA-C03',
    certColor: '#ff9900',
    initials: 'CM',
    avatarColor: '#ff9900',
    quote: 'Pasé de no saber nada de AWS a obtener mi SAA-C03 en 8 semanas. Los simulacros de examen son increíblemente parecidos al real. Subí mi sueldo un 60%.',
    stars: 5,
  },
  {
    name: 'Valentina Torres',
    role: 'Security Architect',
    company: 'Microsoft',
    cert: 'SCS-C02',
    certColor: '#a855f7',
    initials: 'VT',
    avatarColor: '#a855f7',
    quote: 'El asistente IA me explicaba conceptos complejos de KMS y GuardDuty de formas que ningún video de YouTube lograba. Aprobé a la primera con 870/1000.',
    stars: 5,
  },
  {
    name: 'Diego Ramírez',
    role: 'DevOps Engineer',
    company: 'Netflix',
    cert: 'DOP-C02',
    certColor: '#ef4444',
    initials: 'DR',
    avatarColor: '#ef4444',
    quote: 'Los laboratorios de Terraform y CodePipeline son exactamente lo que necesitaba. Pude armar un portafolio real mientras estudiaba. Conseguí trabajo en 3 semanas.',
    stars: 5,
  },
  {
    name: 'Sofía Chen',
    role: 'ML Engineer',
    company: 'Google',
    cert: 'AIF-C01',
    certColor: '#22c55e',
    initials: 'SC',
    avatarColor: '#22c55e',
    quote: 'El contenido de AI Practitioner es el más actualizado que encontré. Las notas de SageMaker y Bedrock están perfectamente organizadas. 100% recomendado.',
    stars: 5,
  },
  {
    name: 'Andrés Pereira',
    role: 'Solutions Architect',
    company: 'Accenture',
    cert: 'SAA-C03',
    certColor: '#ff9900',
    initials: 'AP',
    avatarColor: '#00d2ff',
    quote: 'Las tarjetas flash y las notas de alto rendimiento me ahorraron semanas de estudio. El análisis por dominio me mostró exactamente en qué enfocarme los últimos días.',
    stars: 5,
  },
  {
    name: 'Mariana López',
    role: 'Cloud Developer',
    company: 'Shopify',
    cert: 'DVA-C02',
    certColor: '#3b82f6',
    initials: 'ML',
    avatarColor: '#3b82f6',
    quote: 'Venía del desarrollo web y no sabía nada de cloud. En 5 semanas obtuve el DVA-C02 y dupliqué mi salario. La mentoría 1-on-1 hizo una diferencia enorme.',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] glow-radial-blue opacity-30 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 text-cyber-blue text-xs font-semibold uppercase tracking-widest text-glow-blue">
            <Star className="w-3.5 h-3.5" />
            Casos de Éxito
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Ellos Ya Se Certificaron
          </h2>
          <p className="text-slate-400">
            Miles de engineers como tú usaron AWS.NEXUS para transformar su carrera. Estos son sus resultados.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-panel rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden group cursor-default border border-white/10 hover:border-white/20 transition-colors"
            >
              {/* Quote icon */}
              <Quote className="w-6 h-6 text-white/5 absolute top-4 right-4 rotate-180" />

              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-slate-300 leading-relaxed flex-1">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-extrabold text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.avatarColor}40, ${t.avatarColor}80)`, border: `2px solid ${t.avatarColor}50` }}
                >
                  {t.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500 truncate">{t.role} · {t.company}</p>
                </div>

                {/* Cert badge */}
                <div
                  className="px-2 py-0.5 rounded text-[10px] font-bold font-mono flex-shrink-0"
                  style={{ background: t.certColor + '15', color: t.certColor, border: `1px solid ${t.certColor}30` }}
                >
                  {t.cert}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <p className="text-slate-400 text-sm mb-6">
            Únete a más de <span className="text-white font-semibold">45,000 engineers</span> que ya transformaron su carrera
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-aws-orange to-amber-500 text-white font-bold text-sm shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Empezar Mi Transformación
          </a>
        </motion.div>
      </div>
    </section>
  );
}
