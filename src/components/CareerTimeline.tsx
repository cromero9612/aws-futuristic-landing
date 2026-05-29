import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, ShieldCheck, Cpu, 
  Workflow, HelpCircle, Briefcase, Award, TrendingUp 
} from 'lucide-react';

interface CareerStep {
  id: number;
  role: string;
  level: string;
  salary: string;
  desc: string;
  certs: string[];
  skills: string[];
  icon: React.ComponentType<{ className?: string }>;
}

export default function CareerTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  const steps: CareerStep[] = [
    {
      id: 0,
      role: 'Beginner / Aspiring Engineer',
      level: 'Step 1: Foundational Cloud Entry',
      salary: '$60k - $75k',
      desc: 'Inicio del recorrido. Se enfoca en aprender administración de sistemas Linux, capas de virtualización, redes IP fundamentales, líneas base de seguridad y lógica básica de scripts de shell.',
      certs: ['Cloud Practitioner (CLF)', 'AI Practitioner (AIF)'],
      skills: ['Linux CLI', 'IP Subnets', 'Git/GitHub', 'Cloud Computing Concepts'],
      icon: Compass
    },
    {
      id: 1,
      role: 'Cloud Support Engineer',
      level: 'Step 2: Operations Support',
      salary: '$75k - $95k',
      desc: 'Brinda soporte operacional, monitorea alertas de salud de infraestructura, soluciona problemas de conexiones VPN básicas, configura claves IAM y gestiona reglas de políticas de buckets S3.',
      certs: ['SysOps Administrator (SOA)', 'Solutions Architect Associate (SAA)'],
      skills: ['AWS IAM', 'CloudWatch Logs', 'VPC Routing', 'Troubleshooting'],
      icon: HelpCircle
    },
    {
      id: 2,
      role: 'Cloud Security Specialist',
      level: 'Step 3: DevSecOps Integration',
      salary: '$95k - $125k',
      desc: 'Audita permisos de recursos, configura claves de cifrado KMS, instala reglas de protección WAF y establece detección automatizada de amenazas mediante GuardDuty y reglas de AWS Config.',
      certs: ['AWS Security Specialty (SCS)', 'Solutions Architect Associate (SAA)'],
      skills: ['KMS Encryption', 'AWS WAF', 'GuardDuty', 'Security Audits'],
      icon: ShieldCheck
    },
    {
      id: 3,
      role: 'Cloud Systems Engineer',
      level: 'Step 4: Infrastructure Engineering',
      salary: '$110k - $135k',
      desc: 'Aprovisiona plantillas de infraestructura cloud con Terraform, gestiona imágenes de nodos de cómputo, orquesta grupos de Auto Scaling y diseña topologías de red entre regiones.',
      certs: ['Solutions Architect Associate (SAA)', 'DevOps Engineer Professional (DOP)'],
      skills: ['Terraform (IaC)', 'Docker Containers', 'AWS Systems Manager', 'AutoScaling'],
      icon: Cpu
    },
    {
      id: 4,
      role: 'AWS DevOps Engineer',
      level: 'Step 5: Automation Specialist',
      salary: '$130k - $160k',
      desc: 'Construye pipelines automatizados de despliegue de código, diseña entornos de contenedores con ECS/EKS, gestiona Helm charts y se encarga del monitoreo activo de salud del sistema.',
      certs: ['DevOps Engineer Professional (DOP)', 'Developer Associate (DVA)'],
      skills: ['AWS CodePipeline', 'EKS (Kubernetes)', 'CI/CD Pipelines', 'Prometheus & Grafana'],
      icon: Workflow
    },
    {
      id: 5,
      role: 'AWS Solutions Architect',
      level: 'Step 6: High Level Architectural Design',
      salary: '$145k - $185k+',
      desc: 'Traduce restricciones de negocio en arquitecturas multi-región seguras, escalables y resilientes. Supervisa la optimización de costos, planes de recuperación ante desastres y sincronización de hybrid-cloud.',
      certs: ['Solutions Architect Professional (SAP)', 'Solutions Architect Associate (SAA)'],
      skills: ['Multi-Region Failover', 'Disaster Recovery (RTO/RPO)', 'AWS Organizations', 'Cost Management'],
      icon: Briefcase
    }
  ];

  return (
    <section id="careers" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] glow-radial-blue opacity-40 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-aws-orange/30 bg-aws-orange/5 text-aws-orange text-xs font-semibold uppercase tracking-widest text-glow-orange">
            <TrendingUp className="w-3.5 h-3.5" />
            Arquitectura de Carrera
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Rutas de Carrera en Cloud
          </h2>
          <p className="text-slate-400">
            Timeline interactivo que mapea los prerrequisitos de habilidades, expectativas salariales y credenciales AWS requeridas en cada etapa de tu carrera cloud.
          </p>
        </div>

        {/* Interactive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Timeline / Stepper pipeline (Col 5) */}
          <div className="lg:col-span-5 relative pl-6 sm:pl-8 space-y-6">
            
            {/* Continuous Neon Connecting Connector Line */}
            <div className="absolute left-[29px] sm:left-[37px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-aws-orange via-cyber-blue to-purple-500 opacity-30" />

            {/* Active stepper highlight progress line */}
            <div 
              className="absolute left-[29px] sm:left-[37px] top-4 w-0.5 bg-gradient-to-b from-aws-orange to-cyber-blue transition-all duration-550" 
              style={{ height: `${(activeStep / (steps.length - 1)) * 90}%` }}
            />

            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = activeStep === idx;
              const isPast = idx < activeStep;

              return (
                <div 
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  className="flex items-center gap-4 group cursor-pointer text-left relative"
                >
                  {/* Step bubble */}
                  <span className={`w-8 h-8 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border transition-all z-10 ${
                    isActive 
                      ? 'bg-aws-orange border-aws-orange text-black font-bold shadow-lg shadow-orange-500/30 animate-pulse'
                      : isPast
                        ? 'bg-cyber-blue/10 border-cyber-blue/50 text-cyber-blue'
                        : 'border-slate-800 text-slate-500 bg-slate-950/80 group-hover:border-slate-650'
                  }`}>
                    <StepIcon className="w-4 h-4 sm:w-5.5 sm:h-5.5" />
                  </span>

                  {/* Step Title */}
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{step.level}</span>
                    <h4 className={`text-sm sm:text-base font-bold transition-colors ${
                      isActive ? 'text-aws-orange' : 'text-slate-400 group-hover:text-slate-200'
                    }`}>
                      {step.role}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Role details display panel (Col 7) */}
          <div className="lg:col-span-7 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 text-left relative overflow-hidden"
              >
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-aws-orange/5 rounded-bl-full pointer-events-none" />

                {/* Role Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-white/5">
                  <div>
                    <span className="text-[10px] font-mono text-aws-orange uppercase tracking-widest font-bold">
                      {steps[activeStep].level}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      {steps[activeStep].role}
                    </h3>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 flex flex-col text-center">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Salario Estimado</span>
                    <span className="text-base sm:text-lg font-extrabold text-green-400 font-mono">
                      {steps[activeStep].salary}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {steps[activeStep].desc}
                  </p>

                  {/* Skills Grid */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Habilidades Técnicas Previas</span>
                    <div className="flex flex-wrap gap-2">
                      {steps[activeStep].skills.map((skill, i) => (
                        <span 
                          key={i} 
                          className="px-2.5 py-1 rounded bg-cyber-blue/5 border border-cyber-blue/20 text-xs text-cyber-blue font-mono font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Certifications */}
                  <div className="space-y-2.5 pt-2">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-aws-orange" />
                      Credenciales AWS Objetivo
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {steps[activeStep].certs.map((cert, i) => (
                        <span 
                          key={i} 
                          className="px-2.5 py-1 rounded bg-aws-orange/5 border border-aws-orange/20 text-xs text-aws-orange font-mono font-medium"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
