import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, BookOpen, Layers, Monitor, Lightbulb,
  Table, ChevronDown, Check, HelpCircle
} from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';

interface Flashcard {
  front: string;
  back: string;
}

export default function ExamPrep() {
  const { navigate } = useNavigation();
  const [activeTab, setActiveTab] = useState<'exams' | 'notes' | 'flashcards' | 'labs' | 'tips' | 'cheatsheets'>('exams');
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const tabs = [
    { id: 'exams', label: 'Exámenes de Práctica', icon: FileText },
    { id: 'notes', label: 'Notas de Estudio', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards', icon: Layers },
    { id: 'labs', label: 'Labs Prácticos', icon: Monitor },
    { id: 'tips', label: 'Consejos de Examen', icon: Lightbulb },
    { id: 'cheatsheets', label: 'Cheatsheets', icon: Table },
  ] as const;

  const flashcards: Flashcard[] = [
    { front: '¿Cuál es la diferencia principal entre NAT Gateway y NAT Instance?', back: 'NAT Gateway es administrado, escala automáticamente hasta 45 Gbps y es de alta disponibilidad. NAT Instance es autogestionado, corre en una instancia EC2 y requiere escalado/HA manual.' },
    { front: '¿Cuándo deberías usar S3 Transfer Acceleration?', back: 'Úsalo cuando transfieras archivos a larga distancia a nivel global hacia buckets S3, aprovechando las ubicaciones edge de CloudFront para enrutamiento optimizado.' },
    { front: '¿Qué hace DynamoDB DAX?', back: 'DynamoDB Accelerator (DAX) es una caché en memoria para DynamoDB que entrega tiempos de respuesta en microsegundos para cargas de trabajo con muchas lecturas.' },
    { front: '¿Qué servicio AWS permite orquestar máquinas de estado usando definiciones JSON?', back: 'AWS Step Functions permite a los desarrolladores diseñar y ejecutar flujos de trabajo que integran múltiples servicios AWS.' },
  ];

  const faqs = [
    { q: '¿Por cuánto tiempo son válidos los vouchers de examen de certificación AWS?', a: 'Los vouchers generalmente son válidos por 1 año desde la fecha de compra. Asegúrate de programar y presentar el examen antes de la fecha de vencimiento.' },
    { q: '¿Qué puntaje se requiere para aprobar el examen AWS Solutions Architect Associate?', a: 'El puntaje para aprobar es 720 de 1000. El examen usa puntuación escalada que va de 100 a 1000.' },
    { q: '¿Puedo volver a tomar el examen si no lo apruebo y cuál es la política?', a: 'Sí, debes esperar 14 días antes de volver a presentar el examen. Puedes tomarlo hasta 3 veces en un mismo año.' },
  ];

  return (
    <section id="exams" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] glow-radial-orange opacity-40 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-aws-orange/30 bg-aws-orange/5 text-aws-orange text-xs font-semibold uppercase tracking-widest text-glow-orange">
            <BookOpen className="w-3.5 h-3.5" />
            Suite de Examen Adaptativo
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Preparación Integral para el Examen
          </h2>
          <p className="text-slate-400">
            Selecciona una metodología de aprendizaje para acceder a simulacros personalizados, flashcards interactivas, labs de práctica y cheatsheets cloud.
          </p>
        </div>

        {/* Tab Buttons Scrollable Container */}
        <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-none border-b border-white/5 mb-8 justify-start lg:justify-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setFlippedCard(null);
                }}
                className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-mono font-medium transition-all flex-shrink-0 relative ${
                  isActive 
                    ? 'text-aws-orange border border-aws-orange/20 bg-aws-orange/5' 
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.02] border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="activeExamTab"
                    className="absolute inset-0 border border-aws-orange/40 rounded-lg pointer-events-none neon-border-orange"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Contents */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 min-h-[400px] text-left border border-white/10 relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              
              {/* PRACTICE EXAMS */}
              {activeTab === 'exams' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <FileText className="text-aws-orange" />
                      Simuladores de Examen AWS
                    </h3>
                    <p className="text-slate-400 text-sm">
                      Nuestros simuladores replican el entorno real del examen, el tiempo y los umbrales de aprobación. Cada pregunta incluye justificaciones arquitectónicas paso a paso.
                    </p>
                    
                    {/* Simulated question box */}
                    <div className="p-5 rounded-xl border border-white/5 bg-slate-950/70 space-y-4">
                      <div className="flex justify-between items-center text-xs font-mono text-slate-500">
                        <span>PREGUNTA 14 DE 65</span>
                        <span className="text-aws-orange">TIEMPO: 124 min restantes</span>
                      </div>
                      <h4 className="text-sm font-semibold text-slate-200">
                        Un Arquitecto de Soluciones debe diseñar una aplicación web multi-región de alta disponibilidad. La capa de base de datos requiere replicación de lectura entre regiones con latencia mínima. ¿Qué configuración satisface estos requisitos?
                      </h4>

                      <div className="space-y-2">
                        {[
                          'Amazon RDS para MySQL con despliegue Multi-AZ y réplicas de lectura activas entre regiones.',
                          'Amazon Aurora Global Database con un clúster primario en una región y clústeres secundarios en hasta cinco regiones.',
                          'DynamoDB con índices secundarios locales configurados en todas las regiones objetivo.',
                          'Bucket S3 estándar replicado entre regiones usando Cross-Region Replication (CRR) vinculado a RDS.'
                        ].map((opt, i) => (
                          <div 
                            key={i} 
                            className={`p-3.5 rounded border text-xs cursor-pointer transition-all ${
                              i === 1 
                                ? 'bg-aws-orange/10 border-aws-orange/40 text-aws-orange' 
                                : 'border-white/5 hover:bg-white/[0.02] text-slate-400'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className={`w-5 h-5 rounded-full flex items-center justify-center border font-mono text-[10px] ${
                                i === 1 ? 'bg-aws-orange border-aws-orange text-black font-bold' : 'border-slate-700 text-slate-500'
                              }`}>
                                {String.fromCharCode(65 + i)}
                              </span>
                              <span>{opt}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-xl border border-white/5 bg-white/[0.01]">
                    <div className="space-y-4">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-aws-orange uppercase">Beneficios del Simulador</span>
                      <ul className="space-y-3">
                        {[
                          'Simulaciones cronometradas que replican los tiempos reales de AWS',
                          'Informes de análisis por dominio',
                          'Diagramas visuales detallados que explican las respuestas correctas',
                          'Intentos ilimitados con bases de preguntas rotativas'
                        ].map((benefit, i) => (
                          <li key={i} className="flex gap-2.5 text-xs text-slate-350">
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => navigate({ type: 'exam', certId: 'saa' })}
                      className="w-full mt-6 py-3 rounded-lg bg-gradient-to-r from-aws-orange to-amber-500 text-white font-mono font-bold text-xs shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      LANZAR SIMULADOR SAA →
                    </button>
                  </div>
                </div>
              )}

              {/* STUDY NOTES */}
              {activeTab === 'notes' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <BookOpen className="text-aws-orange" />
                    Notas de Alto Rendimiento
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Hojas de referencia destacando los conceptos AWS más evaluados, límites de API y trampas de arquitectura.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { title: 'Trampas de VPC Peering', text: 'Las conexiones de peering no admiten enrutamiento transitivo (p. ej., enrutar a través de VPC B para conectar VPC A y VPC C). Además, los rangos CIDR no pueden superponerse.' },
                      { title: 'S3 Object Lock', text: 'Capacidad WORM (Write Once, Read Many). El modo Governance permite a usuarios privilegiados modificar los bloqueos; el modo Compliance impide que CUALQUIER usuario (incluido root) los anule.' },
                      { title: 'Tipos de Claves KMS', text: 'Las Customer Managed Keys (CMK) admiten rotación y configuración de políticas. Las AWS Managed Keys rotan automáticamente cada 3 años (no se puede cambiar).' },
                      { title: 'SQS Visibility Timeout', text: 'El período durante el cual SQS evita que otros consumidores reciban y procesen un mensaje. El valor predeterminado es 30 segundos; el máximo es 12 horas.' }
                    ].map((note, idx) => (
                      <div key={idx} className="p-5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-white/10 transition-colors space-y-2">
                        <h4 className="text-sm font-semibold text-aws-orange font-mono">{note.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{note.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FLASHCARDS */}
              {activeTab === 'flashcards' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Layers className="text-aws-orange" />
                      Flashcards de Recuerdo Activo
                    </h3>
                    <span className="text-xs font-mono text-slate-500">TOCA LA TARJETA PARA VER RESPUESTA</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {flashcards.map((card, idx) => {
                      const isFlipped = flippedCard === idx;
                      return (
                        <div
                          key={idx}
                          onClick={() => setFlippedCard(isFlipped ? null : idx)}
                          className="cursor-pointer"
                          style={{ perspective: '1000px', height: '180px' }}
                        >
                          <motion.div
                            style={{ transformStyle: 'preserve-3d', width: '100%', height: '100%', position: 'relative' }}
                            animate={{ rotateY: isFlipped ? 180 : 0 }}
                            transition={{ duration: 0.5, type: 'spring', stiffness: 180, damping: 22 }}
                          >
                            {/* Front Face */}
                            <div
                              className="absolute inset-0 rounded-xl border border-white/5 bg-slate-950/70 p-6 flex flex-col justify-between hover:border-white/10 transition-colors"
                              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                            >
                              <div className="space-y-2">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-cyber-blue uppercase">FLASHCARD {idx + 1}</span>
                                <h4 className="text-sm font-semibold text-slate-200 leading-snug">{card.front}</h4>
                              </div>
                              <span className="text-[10px] font-mono text-slate-500">Toca para ver respuesta →</span>
                            </div>

                            {/* Back Face */}
                            <div
                              className="absolute inset-0 rounded-xl border border-cyber-blue/30 bg-slate-950/90 p-6 flex flex-col justify-between shadow-md shadow-cyan-500/10"
                              style={{
                                backfaceVisibility: 'hidden',
                                WebkitBackfaceVisibility: 'hidden',
                                transform: 'rotateY(180deg)',
                              }}
                            >
                              <div className="space-y-2">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-aws-orange uppercase">Respuesta</span>
                                <p className="text-xs text-slate-300 leading-relaxed">{card.back}</p>
                              </div>
                              <span className="text-[10px] font-mono text-slate-500">← Toca para ocultar</span>
                            </div>
                          </motion.div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* HANDS-ON LABS */}
              {activeTab === 'labs' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8 space-y-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Monitor className="text-aws-orange" />
                      Labs Sandbox y Planos Cloud
                    </h3>
                    <p className="text-slate-400 text-sm">
                      Accede a entornos AWS sandbox aislados. Construye stacks monitoreados en tiempo real sin riesgo de credenciales ni sorpresas en la factura.
                    </p>

                    <div className="space-y-3">
                      {[
                        { title: 'Lab 1: Aloja un Sitio Estático Seguro', task: 'Despliega archivos estáticos en S3, configura CloudFront CDN y vincula enrutamiento DNS personalizado con Route 53 y certificados SSL.', duration: '45 min', diff: 'Principiante' },
                        { title: 'Lab 2: Construye un Clúster Web con Auto Scaling', task: 'Crea grupos de destino, configura Application Load Balancer (ALB) y define plantillas de lanzamiento con métricas de escalado por CPU.', duration: '60 min', diff: 'Intermedio' },
                        { title: 'Lab 3: Orquesta Pipelines Serverless', task: 'Activa Lambda mediante cargas de archivos a S3, extrae datos EXIF, almacena metadata del payload en DynamoDB y envía notificaciones de alerta a SNS.', duration: '75 min', diff: 'Avanzado' }
                      ].map((lab, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-white/5 bg-slate-950/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-white/10 transition-colors">
                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-slate-200 font-mono">{lab.title}</h4>
                            <p className="text-xs text-slate-400 leading-relaxed max-w-xl">{lab.task}</p>
                          </div>
                          <div className="flex items-center gap-3 flex-shrink-0">
                            <span className="text-[10px] font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded text-slate-400">{lab.duration}</span>
                            <span className="text-[10px] font-mono bg-aws-orange/10 border border-aws-orange/20 px-2 py-0.5 rounded text-aws-orange">{lab.diff}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 p-5 rounded-xl border border-white/5 bg-white/[0.01] flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-aws-orange uppercase">Estado del Sandbox Activo</span>
                      <div className="p-3.5 rounded bg-slate-950/80 border border-white/5 font-mono text-[11px] text-slate-400 space-y-1">
                        <div className="flex justify-between">
                          <span>REGIONES:</span>
                          <span className="text-green-400 font-bold">us-east-1, us-west-2</span>
                        </div>
                        <div className="flex justify-between">
                          <span>TIEMPO MÁXIMO:</span>
                          <span>180 minutos</span>
                        </div>
                        <div className="flex justify-between">
                          <span>SANDBOX POOL:</span>
                          <span className="text-cyber-blue">Activo y Disponible</span>
                        </div>
                      </div>
                    </div>
                    <button className="w-full mt-6 py-3 rounded-lg bg-gradient-to-r from-aws-orange to-amber-500 font-bold text-white shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-xs">
                      INICIAR SANDBOX
                    </button>
                  </div>
                </div>
              )}

              {/* EXAM TIPS */}
              {activeTab === 'tips' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Lightbulb className="text-aws-orange" />
                    Estrategias Pro para el Día del Examen
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { step: '01', title: 'Palabras Clave Primero', desc: 'Lee la última línea de la pregunta primero para entender el núcleo del enunciado. Presta atención a palabras clave como "más rentable", "menor sobrecarga operativa" o "alta disponibilidad".' },
                      { step: '02', title: 'Eliminación de Opciones', desc: 'Identifica componentes que violen los requisitos. Por ejemplo, si el enunciado pide "menor sobrecarga operativa", elimina las opciones que sugieran desplegar y gestionar herramientas personalizadas en EC2.' },
                      { step: '03', title: 'Control del Tiempo', desc: 'Apunta a 1.5 minutos por pregunta. Marca los escenarios difíciles y vuelve a ellos después. Revisa tu tiempo restante en las preguntas 20, 40 y 60.' }
                    ].map((tip, idx) => (
                      <div key={idx} className="p-5 rounded-xl border border-white/5 bg-slate-950/40 relative space-y-3">
                        <span className="text-3xl font-extrabold text-white/5 absolute top-2 right-4 font-mono select-none">{tip.step}</span>
                        <h4 className="text-sm font-bold text-aws-orange font-mono">{tip.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{tip.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CHEATSHEETS */}
              {activeTab === 'cheatsheets' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Table className="text-aws-orange" />
                    Comparaciones Clave
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Comparaciones directas de servicios similares para eliminar confusión en el examen.
                  </p>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-mono border-collapse border border-white/5">
                      <thead>
                        <tr className="bg-white/5 text-slate-350">
                          <th className="border border-white/5 p-3 text-left">Característica</th>
                          <th className="border border-white/5 p-3 text-left">NAT Gateway</th>
                          <th className="border border-white/5 p-3 text-left">NAT Instance</th>
                          <th className="border border-white/5 p-3 text-left">Egress-Only IGW</th>
                        </tr>
                      </thead>
                      <tbody className="text-slate-400">
                        <tr className="border border-white/5 hover:bg-white/[0.01]">
                          <td className="border border-white/5 p-3 font-semibold text-slate-300">Protocolo Destino</td>
                          <td className="border border-white/5 p-3">IPv4</td>
                          <td className="border border-white/5 p-3">IPv4</td>
                          <td className="border border-white/5 p-3 text-cyber-blue">SOLO IPv6</td>
                        </tr>
                        <tr className="border border-white/5 hover:bg-white/[0.01]">
                          <td className="border border-white/5 p-3 font-semibold text-slate-300">Gestión</td>
                          <td className="border border-white/5 p-3 text-green-400">Totalmente Administrado</td>
                          <td className="border border-white/5 p-3">Autogestionado (EC2)</td>
                          <td className="border border-white/5 p-3 text-green-400">Totalmente Administrado</td>
                        </tr>
                        <tr className="border border-white/5 hover:bg-white/[0.01]">
                          <td className="border border-white/5 p-3 font-semibold text-slate-300">Escalado</td>
                          <td className="border border-white/5 p-3">Automático hasta 45 Gbps</td>
                          <td className="border border-white/5 p-3">Redimensionamiento manual de instancia</td>
                          <td className="border border-white/5 p-3">Escala automáticamente</td>
                        </tr>
                        <tr className="border border-white/5 hover:bg-white/[0.01]">
                          <td className="border border-white/5 p-3 font-semibold text-slate-300">Costos</td>
                          <td className="border border-white/5 p-3">Cargo por hora + GB de datos</td>
                          <td className="border border-white/5 p-3">Tarifas estándar de EC2 por hora</td>
                          <td className="border border-white/5 p-3 text-green-400">GRATIS</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Collapsible FAQ Accordions */}
        <div className="mt-16 max-w-4xl mx-auto space-y-4">
          <h3 className="text-xl font-bold text-center text-white mb-6">Preguntas Frecuentes</h3>
          {faqs.map((faq, idx) => {
            const isOpen = openAccordion === idx;
            return (
              <div 
                key={idx}
                className="border border-white/5 rounded-xl bg-slate-950/40 overflow-hidden"
              >
                <button
                  onClick={() => setOpenAccordion(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center p-5 text-left font-semibold text-slate-200 hover:text-white transition-colors"
                >
                  <span className="text-sm font-mono flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-aws-orange" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 pt-1 text-xs text-slate-400 leading-relaxed border-t border-white/5">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
