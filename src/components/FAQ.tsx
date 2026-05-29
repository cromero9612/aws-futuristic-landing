import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle, AlertCircle } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
  category: string;
}

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      category: 'Labs',
      q: '¿Necesito una cuenta personal de AWS para usar los sandbox labs?',
      a: 'No. Aprovisionamos cuentas sandbox de AWS temporales y aisladas automáticamente en segundo plano. Recibes enlaces de consola pre-autenticados o credenciales CLI temporales. No hay riesgos de facturación ni responsabilidades por fugas de recursos.'
    },
    {
      category: 'Exámenes',
      q: '¿Las preguntas del examen están actualizadas para SAA-C03 y CLF-C02?',
      a: 'Sí. Nuestra base de preguntas es revisada semanalmente por AWS Certified Solutions Architects Professional. Actualizamos constantemente las opciones para reflejar cambios de temario, nuevos servicios (como Amazon Bedrock) y preguntas retiradas.'
    },
    {
      category: 'Proyectos',
      q: '¿Puedo exportar mis plantillas de proyectos sandbox?',
      a: 'Por supuesto. Cada proyecto práctico sandbox está impulsado por Infrastructure as Code (IaC) estándar de la industria. Puedes descargar las configuraciones completas de Terraform, scripts shell y Dockerfiles para ejecutarlos en tu propia cuenta empresarial de AWS.'
    },
    {
      category: 'Certificaciones',
      q: '¿Ofrecen certificados verificables de finalización?',
      a: 'Sí. Al completar un roadmap de certificación o una serie de labs especializados, recibirás una insignia de verificación criptográfica. Puedes compartirla directamente en LinkedIn y queda indexada en tu perfil público de Nexus.'
    },
    {
      category: 'Facturación',
      q: '¿Puedo empezar a aprender gratis?',
      a: 'Sí. Nuestros roadmaps fundacionales, desafíos de escenario diarios y cheatsheets estándar son completamente gratuitos. Puedes actualizar a los planes Pro o Enterprise para acceder a labs multi-región avanzados y simuladores de examen ilimitados.'
    },
    {
      category: 'Cuentas',
      q: '¿Puedo conectar la suscripción de mi empresa o SSO?',
      a: 'Sí, nuestra plataforma soporta integraciones SAML 2.0 y SSO de Okta/Google Workspace. Los administradores Enterprise reciben dashboards centralizados para auditar el progreso del equipo, costos de labs y tasas de aprobación de certificaciones.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-radial-blue opacity-30 pointer-events-none z-0" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 text-cyber-blue text-xs font-semibold uppercase tracking-widest text-glow-blue">
            <HelpCircle className="w-3.5 h-3.5" />
            SOPORTE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Preguntas Frecuentes
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Encuentra respuestas a preguntas sobre credenciales, actualizaciones del plan de estudios, precios y suscripciones corporativas.
          </p>
        </div>

        {/* Interactive Search Bar */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar preguntas (ej. sandbox, SAA-C03)..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setOpenIdx(null);
            }}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/10 bg-slate-950/80 text-sm text-slate-200 placeholder-slate-550 focus:outline-none focus:border-aws-orange/50 transition-all font-mono shadow-inner shadow-black/40"
          />
        </div>

        {/* FAQ Accordions List */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <motion.div 
                  key={idx}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="border border-white/5 rounded-xl bg-slate-950/40 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-5 text-left font-semibold text-slate-200 hover:text-white transition-colors"
                  >
                    <span className="text-sm font-mono flex items-center gap-3 pr-4">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400 uppercase tracking-widest">
                        {faq.category}
                      </span>
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/5">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Empty search state */}
          {filteredFaqs.length === 0 && (
            <div className="p-8 text-center rounded-xl border border-white/5 bg-slate-950/20 text-slate-500 font-mono text-xs flex flex-col items-center gap-2">
              <AlertCircle className="w-5 h-5 text-slate-650" />
              No se encontraron preguntas para "{searchQuery}"
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
