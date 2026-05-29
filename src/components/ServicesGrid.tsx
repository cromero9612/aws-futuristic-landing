import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, HardDrive, Database, Terminal, Globe, 
  ShieldCheck, Zap, Server, Network, ShieldAlert 
} from 'lucide-react';

interface AWSService {
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
  color: string;
  glowColor: string;
}

function ServiceCard({ service }: { service: AWSService }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const Icon = service.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    // Center point coordinates
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;
    // Offset from center
    const x = e.clientX - cardCenterX;
    const y = e.clientY - cardCenterY;
    
    // Scale rotation to max 12 degrees
    const rX = -(y / (rect.height / 2)) * 12;
    const rY = (x / (rect.width / 2)) * 12;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div 
      className="perspective-1000 w-full h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className={`w-full h-full glass-panel rounded-2xl p-6 relative overflow-hidden transition-all duration-300 select-none flex flex-col justify-between hover:border-aws-orange/45 ${service.glowColor}`}
      >
        {/* Floating gradient accent */}
        <div className={`absolute -top-10 -left-10 w-24 h-24 bg-gradient-to-br ${service.color} opacity-[0.03] rounded-full blur-xl pointer-events-none`} />

        {/* Content */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{service.category}</span>
            <div className={`p-2.5 rounded-xl bg-white/5 border border-white/10 text-white`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-lg font-bold text-white mb-2 font-mono group-hover:text-aws-orange transition-colors">
            {service.name}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {service.desc}
          </p>
        </div>

        {/* Bottom design elements */}
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5 text-[10px] font-mono text-slate-500">
          <span>PORT: 443 / SSL</span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            READY
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function ServicesGrid() {
  const services: AWSService[] = [
    {
      name: 'EC2',
      category: 'Compute',
      icon: Cpu,
      desc: 'Elastic Compute Cloud. Servidores virtuales seguros y escalables diseñados para manejar cargas de trabajo empresariales dinámicas con capacidad de pago por uso.',
      color: 'from-orange-500 to-amber-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(255,153,0,0.12)]'
    },
    {
      name: 'Amazon S3',
      category: 'Storage',
      icon: HardDrive,
      desc: 'Simple Storage Service. Almacenamiento de objetos de alta durabilidad diseñado para 99.999999999% de durabilidad, ideal para sitios estáticos y backups.',
      color: 'from-green-500 to-emerald-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.12)]'
    },
    {
      name: 'Amazon RDS',
      category: 'Database',
      icon: Database,
      desc: 'Relational Database Service. Instancias de BD administradas compatibles con MySQL, PostgreSQL, Aurora y SQL Server con replicación Multi-AZ de alta disponibilidad.',
      color: 'from-blue-500 to-cyan-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(59,130,246,0.12)]'
    },
    {
      name: 'AWS Lambda',
      category: 'Serverless',
      icon: Terminal,
      desc: 'Funciones serverless orientadas a eventos. Ejecuta código en respuesta a eventos sin aprovisionar máquinas virtuales ni gestionar sistemas operativos.',
      color: 'from-orange-500 to-red-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(239,68,68,0.12)]'
    },
    {
      name: 'Amazon CloudFront',
      category: 'Content Delivery',
      icon: Globe,
      desc: 'Red de Distribución de Contenido (CDN) de baja latencia integrada con AWS Shield para cachear archivos estáticos y dinámicos globalmente en nodos edge.',
      color: 'from-cyan-500 to-teal-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(6,182,212,0.12)]'
    },
    {
      name: 'AWS IAM',
      category: 'Security & Identity',
      icon: ShieldCheck,
      desc: 'Identity and Access Management. Crea y gestiona claves de seguridad, roles, políticas y permisos detallados para usuarios de la API de AWS.',
      color: 'from-red-500 to-pink-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(236,72,153,0.12)]'
    },
    {
      name: 'Amazon DynamoDB',
      category: 'NoSQL Database',
      icon: Zap,
      desc: 'Base de datos NoSQL de clave-valor totalmente administrada, diseñada para ofrecer rendimiento de milisegundos de un solo dígito a escalas masivas.',
      color: 'from-amber-400 to-orange-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(245,158,11,0.12)]'
    },
    {
      name: 'Amazon ECS',
      category: 'Containers',
      icon: Server,
      desc: 'Elastic Container Service. Orquestador altamente seguro y consciente de metadatos para lanzar y escalar microservicios Docker sin interrupciones.',
      color: 'from-blue-500 to-indigo-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(99,102,241,0.12)]'
    },
    {
      name: 'Amazon EKS',
      category: 'Containers',
      icon: Network,
      desc: 'Elastic Kubernetes Service. Despliega, gestiona y escala planos de control Kubernetes de forma segura sobre cómputo AWS Fargate.',
      color: 'from-indigo-500 to-purple-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.12)]'
    },
    {
      name: 'Amazon Route 53',
      category: 'Networking & DNS',
      icon: ShieldAlert,
      desc: 'Servicio de Sistema de Nombres de Dominio (DNS) en la nube de alta disponibilidad que ofrece enrutamiento por latencia global, verificación de salud y registro de dominios.',
      color: 'from-cyan-500 to-blue-500',
      glowColor: 'hover:shadow-[0_0_20px_rgba(59,130,246,0.12)]'
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] glow-radial-orange opacity-40 pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 text-cyber-blue text-xs font-semibold uppercase tracking-widest text-glow-blue">
            <Cpu className="w-3.5 h-3.5" />
            Biblioteca de Infraestructura
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Biblioteca de Servicios Core AWS
          </h2>
          <p className="text-slate-400">
            Pasa el cursor sobre cada servicio para explorar las capas fundamentales de cómputo, almacenamiento y redes que configurarás.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
