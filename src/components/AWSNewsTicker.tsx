import { ShieldAlert, RefreshCw, Trophy, Cpu, CloudLightning } from 'lucide-react';

export default function AWSNewsTicker() {
  const tickerItems = [
    { label: 'EXAMEN SYS-C04', text: 'Simulacro de examen actualizado hace 5 min', icon: RefreshCw, color: 'text-cyber-blue' },
    { label: 'ESTADÍSTICAS GLOBALES', text: '14,204 ingenieros activos en labs sandbox', icon: Cpu, color: 'text-green-400' },
    { label: 'CLASIFICACIÓN', text: '¡Usuario @cloud_hacker alcanzó racha de 120 días de estudio!', icon: Trophy, color: 'text-aws-orange' },
    { label: 'SYSOPS ACTIVO', text: 'Desplegando plantillas Terraform en us-west-2', icon: CloudLightning, color: 'text-purple-400' },
    { label: 'SEGURIDAD AWS', text: 'Preguntas de simulacro IAM Specialty actualizadas', icon: ShieldAlert, color: 'text-red-400' },
    { label: 'NUEVO PLAN', text: 'Roadmap de AWS Certified AI Practitioner ya está EN VIVO', icon: RefreshCw, color: 'text-cyber-blue' },
  ];

  return (
    <div id="news" className="w-full bg-slate-950/90 border-y border-white/5 py-3 overflow-hidden select-none relative z-10 glass-panel">
      {/* Glow overlays on edges */}
      <div className="absolute top-0 left-0 bottom-0 w-24 bg-gradient-to-r from-slate-950 to-transparent z-20 pointer-events-none" />
      <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-l from-slate-950 to-transparent z-20 pointer-events-none" />

      {/* Ticker scrolling content */}
      <div className="flex whitespace-nowrap gap-16 animate-[grid-scroll_24s_linear_infinite] w-max">
        {/* Double items for continuous loop */}
        {[...tickerItems, ...tickerItems].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-2 text-xs font-mono">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-white/5 border border-white/10 ${item.color}`}>
                {item.label}
              </span>
              <Icon className={`w-3.5 h-3.5 ${item.color} animate-spin-slow`} style={{ animationDuration: '6s' }} />
              <span className="text-slate-400">{item.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
