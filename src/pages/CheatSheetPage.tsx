import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { getCheatSheetByCert } from '../data/cheatsheets';
import { certifications } from '../data/certifications';

interface CheatSheetPageProps {
  certId: string;
}

export default function CheatSheetPage({ certId }: CheatSheetPageProps) {
  const { goBack } = useNavigation();
  const cert = certifications.find(c => c.id === certId);
  const sheet = getCheatSheetByCert(certId);
  const [openSections, setOpenSections] = useState<Set<number>>(new Set([0]));

  const toggle = (i: number) => {
    setOpenSections(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const expandAll = () => setOpenSections(new Set(sheet?.sections.map((_, i) => i) ?? []));
  const collapseAll = () => setOpenSections(new Set());

  if (!cert) return null;

  if (!sheet) {
    return (
      <div className="min-h-screen bg-dark-bg text-slate-200 flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-12 h-12 mx-auto mb-4 text-slate-600" />
          <p className="text-slate-400">Cheat sheet no disponible para esta certificación.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-slate-200 pb-16">
      {/* Header */}
      <div className="border-b border-slate-800 bg-dark-bg/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Volver
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-slate-100 truncate">
              Cheat Sheet — {cert.code}
            </h1>
            <p className="text-sm text-slate-400">{cert.title}</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={expandAll}
              className="px-2.5 py-1 rounded-lg border border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
            >
              Expandir todo
            </button>
            <button
              onClick={collapseAll}
              className="px-2.5 py-1 rounded-lg border border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
            >
              Colapsar todo
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-8 space-y-4">
        {sheet.sections.map((section, si) => {
          const isOpen = openSections.has(si);
          return (
            <motion.div
              key={si}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: si * 0.05 }}
              className="glass-panel rounded-xl border border-slate-700/50 overflow-hidden"
            >
              {/* Section header */}
              <button
                onClick={() => toggle(si)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-700/20 transition-colors"
              >
                <span className="font-semibold text-slate-100 text-base">{section.title}</span>
                {isOpen
                  ? <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  : <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
                }
              </button>

              {/* Section body */}
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-slate-700/50"
                >
                  <div className="divide-y divide-slate-700/30">
                    {section.items.map((item, ii) => (
                      <div key={ii} className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-4">
                        <span className="text-aws-orange font-medium text-sm flex-shrink-0 pt-0.5">
                          {item.label}
                        </span>
                        <div>
                          <span className="text-slate-300 text-sm leading-relaxed">{item.value}</span>
                          {item.note && (
                            <p className="text-slate-500 text-xs mt-1 italic">{item.note}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
