import { useState, useEffect } from 'react';
import { Menu, X, Cloud, Terminal, Award, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigation } from '../contexts/NavigationContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentPage, navigate, goBack } = useNavigation();

  const isLanding = currentPage.type === 'landing';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const landingNavItems = [
    { name: 'Inicio', href: '#home' },
    { name: 'Rutas', href: '#roadmaps' },
    { name: 'Path IA', href: '#path-finder' },
    { name: 'Exámenes', href: '#exams' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'glass-panel border-b border-white/10 bg-dark-bg/85 py-3 shadow-lg shadow-black/30'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <button
            onClick={() => isLanding ? window.scrollTo({ top: 0, behavior: 'smooth' }) : navigate({ type: 'landing' })}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative">
              <Cloud className="w-8 h-8 text-aws-orange animate-pulse-glow" />
              <Terminal className="w-4 h-4 text-cyber-blue absolute -bottom-1 -right-1" />
            </div>
            <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-white via-slate-200 to-aws-orange bg-clip-text text-transparent">
              AWS<span className="text-cyber-blue font-light">.NEXUS</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {isLanding ? (
              landingNavItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors rounded-lg"
                >
                  {item.name}
                </a>
              ))
            ) : (
              <button
                onClick={goBack}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors rounded-lg"
              >
                ← Inicio
              </button>
            )}

            {/* Certifications hub link — always visible */}
            <button
              onClick={() => navigate({ type: 'certifications' })}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                currentPage.type === 'certifications'
                  ? 'text-aws-orange'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5" /> Certificaciones
            </button>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate({ type: 'certifications' })}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all overflow-hidden border border-aws-orange/30 neon-border-orange hover:border-aws-orange text-aws-orange hover:text-white relative group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-aws-orange/10 to-cyber-blue/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              <GraduationCap className="w-4 h-4 relative" />
              <span className="relative">Comenzar</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-dark-bg/95 glass-panel overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {isLanding ? (
                landingNavItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-lg text-base font-medium text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                ))
              ) : (
                <button
                  onClick={() => { goBack(); setIsOpen(false); }}
                  className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
                >
                  ← Volver al inicio
                </button>
              )}

              <button
                onClick={() => { navigate({ type: 'certifications' }); setIsOpen(false); }}
                className="w-full flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium text-aws-orange bg-aws-orange/5 hover:bg-aws-orange/10 transition-colors"
              >
                <Award className="w-4 h-4" /> Ver todas las Certificaciones
              </button>

              <div className="pt-2 px-2">
                <button
                  onClick={() => { navigate({ type: 'certifications' }); setIsOpen(false); }}
                  className="w-full text-center py-3 rounded-lg bg-gradient-to-r from-aws-orange to-amber-500 font-medium text-white shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
                >
                  <GraduationCap className="w-4 h-4" /> Comenzar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
