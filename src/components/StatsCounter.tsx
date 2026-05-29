import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Users, TrendingUp, Award, DollarSign, type LucideIcon } from 'lucide-react';

interface Stat {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  icon: LucideIcon;
  color: string;
  glow: string;
  desc: string;
}

function CountUp({ target, prefix = '', suffix = '', started }: { target: number; prefix?: string; suffix?: string; started: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalFrames = 80;
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const timer = setInterval(() => {
      frame++;
      const progress = easeOut(frame / totalFrames);
      setDisplay(Math.floor(progress * target));
      if (frame >= totalFrames) {
        setDisplay(target);
        clearInterval(timer);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <span>
      {prefix}{display.toLocaleString()}{suffix}
    </span>
  );
}

const stats: Stat[] = [
  {
    label: 'Engineers Certificados',
    value: 45000,
    suffix: '+',
    icon: Users,
    color: '#ff9900',
    glow: 'rgba(255,153,0,0.2)',
    desc: 'Estudiantes que completaron al menos una certificación AWS con nosotros',
  },
  {
    label: 'Tasa de Aprobación',
    value: 982,
    suffix: '%',
    prefix: '',
    icon: TrendingUp,
    color: '#22c55e',
    glow: 'rgba(34,197,94,0.2)',
    desc: 'De nuestros estudiantes aprueba su certificación en el primer intento',
  },
  {
    label: 'Paths de Certificación',
    value: 7,
    suffix: '',
    icon: Award,
    color: '#00d2ff',
    glow: 'rgba(0,210,255,0.2)',
    desc: 'Desde Cloud Practitioner hasta DevOps Professional y Specialty tracks',
  },
  {
    label: 'Aumento de Salario',
    value: 42,
    suffix: 'k',
    prefix: '$',
    icon: DollarSign,
    color: '#a855f7',
    glow: 'rgba(168,85,247,0.2)',
    desc: 'Promedio de incremento anual que reportan nuestros graduados en 6 meses',
  },
];

export default function StatsCounter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-16 relative border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-aws-orange/[0.03] via-transparent to-cyber-blue/[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const StatIcon = stat.icon;
            const displayValue = stat.label === 'Tasa de Aprobación' ? stat.value / 10 : stat.value;
            const displaySuffix = stat.label === 'Tasa de Aprobación' ? '%' : stat.suffix;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-6 text-center relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
                style={{ boxShadow: `0 0 30px ${stat.glow}` }}
              >
                {/* Background glow */}
                <div
                  className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity rounded-2xl"
                  style={{ background: `radial-gradient(circle at center, ${stat.color}, transparent)` }}
                />

                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: stat.color + '15', border: `1px solid ${stat.color}40` }}
                >
                  <div style={{ color: stat.color }}><StatIcon className="w-5 h-5" /></div>
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1 tabular-nums" style={{ color: stat.color } as React.CSSProperties}>
                  <CountUp
                    target={displayValue}
                    prefix={stat.prefix}
                    suffix={displaySuffix}
                    started={isInView}
                  />
                </div>

                <p className="text-sm font-semibold text-white mb-2">{stat.label}</p>
                <p className="text-[11px] text-slate-500 leading-snug">{stat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
