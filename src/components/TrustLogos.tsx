import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const companies = [
  { name: 'Amazon', abbr: 'AWS', color: '#ff9900' },
  { name: 'Google', abbr: 'Google', color: '#4285f4' },
  { name: 'Microsoft', abbr: 'MSFT', color: '#00a4ef' },
  { name: 'Meta', abbr: 'Meta', color: '#0866ff' },
  { name: 'Netflix', abbr: 'Netflix', color: '#e50914' },
  { name: 'Accenture', abbr: 'ACC', color: '#a100ff' },
  { name: 'Deloitte', abbr: 'DLT', color: '#86bc25' },
  { name: 'IBM', abbr: 'IBM', color: '#1f70c1' },
  { name: 'Shopify', abbr: 'Shopify', color: '#96bf48' },
  { name: 'Spotify', abbr: 'Spotify', color: '#1db954' },
];

const certBadges = [
  { name: 'Cloud Practitioner', level: 'Foundational', color: '#64748b' },
  { name: 'Solutions Architect', level: 'Associate', color: '#ff9900' },
  { name: 'Developer', level: 'Associate', color: '#3b82f6' },
  { name: 'SysOps Admin', level: 'Associate', color: '#6366f1' },
  { name: 'Security', level: 'Specialty', color: '#a855f7' },
  { name: 'DevOps Engineer', level: 'Professional', color: '#ef4444' },
];

export default function TrustLogos() {
  return (
    <section className="py-12 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Graduates working at */}
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-mono uppercase tracking-widest">
            <Shield className="w-3 h-3 text-green-500" />
            Nuestros graduados trabajan en
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {companies.map((co, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group flex items-center gap-1.5 cursor-default"
              >
                <div
                  className="w-2 h-2 rounded-full opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{ background: co.color }}
                />
                <span className="text-slate-500 group-hover:text-slate-300 transition-colors text-sm font-semibold tracking-wide">
                  {co.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5" />

        {/* AWS Cert badges */}
        <div className="text-center space-y-6">
          <p className="text-xs text-slate-500 font-mono uppercase tracking-widest">
            Certificaciones AWS que impartimos
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {certBadges.map((badge, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg border glass-panel cursor-default"
                style={{ borderColor: badge.color + '40' }}
              >
                <div
                  className="w-5 h-5 rounded flex items-center justify-center text-[8px] font-extrabold"
                  style={{ background: badge.color + '20', color: badge.color }}
                >
                  AWS
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-slate-200 leading-none">{badge.name}</p>
                  <p className="text-[10px] font-mono mt-0.5" style={{ color: badge.color }}>{badge.level}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
