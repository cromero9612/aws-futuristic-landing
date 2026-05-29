import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { 
  Cloud, Cpu, Database, Shield, Brain, 
  Layers, Play, CheckCircle2, ArrowRight 
} from 'lucide-react';

export default function Hero() {
  const [pipelineState, setPipelineState] = useState('idle'); // idle, deploying, success
  const [activeStep, setActiveStep] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>(['$ aws s3 sync . s3://aws-nexus-deploy', 'Initializing deployment...']);

  // Parallax mouse effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 200 };
  const floatX = useSpring(useTransform(mouseX, [-400, 400], [-20, 20]), springConfig);
  const floatY = useSpring(useTransform(mouseY, [-400, 400], [-20, 20]), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = clientX - window.innerWidth / 2;
      const y = clientY - window.innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Simulate pipeline run
  const runPipeline = () => {
    if (pipelineState === 'deploying') return;
    setPipelineState('deploying');
    setActiveStep(0);
    setTerminalLogs(['$ terraform apply -auto-approve', 'Initializing AWS Provider...']);

    const steps = [
      { log: 'Plan: 3 to add, 0 to change, 0 to destroy.', delay: 1000 },
      { log: 'aws_vpc.nexus_vpc: Creating...', delay: 2000 },
      { log: 'aws_subnet.public_a: Creating...', delay: 3000 },
      { log: 'aws_ecs_cluster.production: Creating...', delay: 4200 },
      { log: 'aws_ecs_service.app_service: Creating...', delay: 5500 },
      { log: 'Apply complete! Resources: 5 added.', delay: 6800 }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setTerminalLogs(prev => [...prev, step.log]);
        setActiveStep(idx + 1);
        if (idx === steps.length - 1) {
          setPipelineState('success');
        }
      }, step.delay);
    });
  };

  const stepsList = [
    { label: 'Git Push', desc: 'Main branch commit' },
    { label: 'Terraform Plan', desc: 'Compute infrastructure diff' },
    { label: 'AWS Deploy', desc: 'Crear stacks ECS & VPC' },
    { label: 'Health Check', desc: 'Route 53 dns validation' }
  ];

  const floatingIcons = [
    { Icon: Cloud, color: 'text-aws-orange', size: 'w-10 h-10', top: '15%', left: '10%', delay: 0 },
    { Icon: Cpu, color: 'text-cyber-blue', size: 'w-8 h-8', top: '25%', left: '20%', delay: 1.5 },
    { Icon: Database, color: 'text-purple-500', size: 'w-12 h-12', top: '75%', left: '8%', delay: 0.5 },
    { Icon: Shield, color: 'text-green-500', size: 'w-9 h-9', top: '65%', left: '25%', delay: 2 },
    { Icon: Brain, color: 'text-aws-orange', size: 'w-11 h-11', top: '80%', left: '42%', delay: 1 },
    { Icon: Layers, color: 'text-cyber-blue', size: 'w-10 h-10', top: '12%', left: '48%', delay: 2.5 }
  ];

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-20 flex items-center overflow-hidden tech-dots">
      {/* Background Neon Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] glow-radial-orange pointer-events-none z-0" />
      <div className="absolute top-2/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] glow-radial-blue pointer-events-none z-0" />
      
      {/* Scroll indicator overlay */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none z-0" />

      {/* Floating AWS Node Network */}
      {floatingIcons.map((item, index) => {
        const { Icon, color, size, top, left, delay } = item;
        return (
          <motion.div
            key={index}
            style={{ x: floatX, y: floatY, top, left }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ 
              opacity: [0.4, 0.8, 0.4], 
              scale: 1,
              y: [0, -15, 0]
            }}
            transition={{
              opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay },
              y: { duration: 5 + index, repeat: Infinity, ease: "easeInOut", delay },
              default: { duration: 1 }
            }}
            className={`absolute pointer-events-auto hidden lg:flex items-center justify-center p-3 rounded-xl glass-panel cursor-pointer hover:border-aws-orange hover:shadow-lg hover:shadow-orange-500/20 z-10`}
          >
            <Icon className={`${size} ${color}`} />
          </motion.div>
        );
      })}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 text-left space-y-6">
            {/* Tagline */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-aws-orange/30 bg-aws-orange/5 text-aws-orange text-xs sm:text-sm font-semibold uppercase tracking-widest text-glow-orange"
            >
              <span className="w-2 h-2 rounded-full bg-aws-orange animate-ping" />
              Ecosistema de Aprendizaje AWS Next-Gen
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight font-sans"
            >
              Domina AWS & <br />
              <span className="bg-gradient-to-r from-aws-orange via-amber-400 to-cyber-blue bg-clip-text text-transparent">
                Cloud Engineering
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-slate-300 text-lg leading-relaxed max-w-xl"
            >
              Cierra la brecha entre teoría y experiencia cloud. Aprende AWS con roadmaps paso a paso, labs sandbox, simulacros completos y suites de despliegue de infraestructura real.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a 
                href="#portal" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-aws-orange to-amber-500 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Empezar Gratis
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#roadmaps" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-white"
              >
                Explorar rutas
              </a>
            </motion.div>

            {/* Mini stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">45k+</p>
                <p className="text-xs sm:text-sm text-slate-400">Ingenieros Formados</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-cyber-blue text-glow-blue">98.2%</p>
                <p className="text-xs sm:text-sm text-slate-400">Tasa de Aprobación</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-green-500">120+</p>
                <p className="text-xs sm:text-sm text-slate-400">Labs Prácticos</p>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Dashboard Illustration */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10 text-left relative"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs text-slate-400 font-mono ml-2">AWS.NEXUS // PIPELINE_CONSOLE</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-green-500/10 text-green-400 text-[10px] font-mono font-bold tracking-widest border border-green-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                  EN LÍNEA
                </div>
              </div>

              {/* Main content grid */}
              <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                
                {/* Visual Pipeline Tracker (Col 7) */}
                <div className="md:col-span-7 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">Despliegue Infra</h3>
                    <button
                      onClick={runPipeline}
                      disabled={pipelineState === 'deploying'}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-all font-bold ${
                        pipelineState === 'deploying'
                          ? 'bg-slate-800 text-slate-500 border border-white/5 cursor-not-allowed'
                          : 'bg-aws-orange text-black border border-aws-orange/20 shadow-md shadow-orange-500/15 hover:shadow-orange-500/30'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {pipelineState === 'deploying' ? 'DESPLEGANDO...' : 'EJECUTAR PIPELINE'}
                    </button>
                  </div>

                  {/* Steps Progress */}
                  <div className="space-y-2">
                    {stepsList.map((step, idx) => {
                      let stepStatus = 'idle';
                      if (idx < activeStep) stepStatus = 'success';
                      else if (idx === activeStep && pipelineState === 'deploying') stepStatus = 'active';

                      return (
                        <div 
                          key={idx}
                          className={`p-3 rounded-lg border transition-all ${
                            stepStatus === 'success' 
                              ? 'bg-green-500/5 border-green-500/20' 
                              : stepStatus === 'active'
                                ? 'bg-aws-orange/5 border-aws-orange/40 neon-border-orange'
                                : 'bg-white/[0.02] border-white/5'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold font-mono border ${
                                stepStatus === 'success'
                                  ? 'bg-green-500 border-green-500 text-black'
                                  : stepStatus === 'active'
                                    ? 'bg-aws-orange border-aws-orange text-black animate-pulse'
                                    : 'border-slate-700 text-slate-500 bg-transparent'
                              }`}>
                                {stepStatus === 'success' ? <CheckCircle2 className="w-3 h-3 text-black stroke-[3px]" /> : idx + 1}
                              </span>
                              <div>
                                <h4 className={`text-xs font-bold font-mono ${
                                  stepStatus === 'success' ? 'text-green-400' : stepStatus === 'active' ? 'text-aws-orange' : 'text-slate-400'
                                }`}>
                                  {step.label}
                                </h4>
                              </div>
                            </div>
                            <span className="text-[10px] text-slate-500 font-mono">{step.desc}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right side stats/architecture mockup (Col 5) */}
                <div className="md:col-span-5 flex flex-col gap-4">
                  {/* Service Monitor */}
                  <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/5 space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Estado de Nodos AWS</span>
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-xs text-slate-300 font-mono">ecs_task_health</span>
                      <span className="text-xs font-bold text-green-400 font-mono">99.9%</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-xs text-slate-300 font-mono">vpc_latency</span>
                      <span className="text-xs font-bold text-cyber-blue font-mono">4.2ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-300 font-mono">cost_optimizer</span>
                      <span className="text-xs font-bold text-aws-orange font-mono">Active</span>
                    </div>
                  </div>

                  {/* Cert Readiness Tracker */}
                  <div className="p-3.5 rounded-lg bg-gradient-to-br from-aws-orange/5 to-purple-500/5 border border-aws-orange/15 space-y-2 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
                    <span className="text-[10px] font-bold text-aws-orange uppercase tracking-widest font-mono">Estado de Preparación SAA-C03</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-white">82</span>
                      <span className="text-xs text-slate-400">/ 100 Preparación</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5">
                      <div className="bg-gradient-to-r from-aws-orange to-purple-500 h-1.5 rounded-full" style={{ width: '82%' }} />
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono">Fuerte en VPC, enfocarse en seguridad RDS.</p>
                  </div>
                </div>
              </div>

              {/* Terminal Code panel */}
              <div className="border-t border-white/5 bg-slate-950 p-4 font-mono text-xs">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span>TERMSHELL v2.4</span>
                  <span className="text-[10px]">ESC para cerrar</span>
                </div>
                <div className="space-y-1 max-h-[110px] overflow-y-auto scrollbar-thin text-slate-400 select-all">
                  {terminalLogs.map((log, i) => (
                    <div key={i} className="flex gap-2">
                      <span className={log.startsWith('$') ? 'text-cyber-blue' : 'text-slate-300'}>
                        {log.startsWith('$') ? '' : '>'}
                      </span>
                      <span>{log}</span>
                    </div>
                  ))}
                  {pipelineState === 'deploying' && (
                    <div className="text-aws-orange animate-pulse flex items-center gap-1">
                      <span>_</span>
                    </div>
                  )}
                  {pipelineState === 'success' && (
                    <div className="text-green-400 font-bold border border-green-500/30 bg-green-500/5 p-2 rounded mt-2 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      <span>¡Despliegue completado! Estado de Terraform sincronizado con AWS Cloud.</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
