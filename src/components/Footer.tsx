import { useState } from 'react';
import { 
  Cloud, Terminal, MessageSquare, Send 
} from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const footerLinks = [
    {
      title: 'Plataforma',
      items: [
        { label: 'Sandbox Labs', href: '#labs' },
        { label: 'Simuladores de Examen', href: '#exams' },
        { label: 'Roadmaps Interactivos', href: '#roadmaps' },
        { label: 'Ligas Gamificadas', href: '#labs' },
      ],
    },
    {
      title: 'Certificaciones',
      items: [
        { label: 'Cloud Practitioner', href: '#roadmaps' },
        { label: 'Solutions Architect', href: '#roadmaps' },
        { label: 'DevOps Engineer', href: '#roadmaps' },
        { label: 'Developer Associate', href: '#roadmaps' },
      ],
    },
    {
      title: 'Recursos',
      items: [
        { label: 'Cheat sheets AWS', href: '#exams' },
        { label: 'Diagramas de arquitectura', href: '#home' },
        { label: 'Noticias semanales', href: '#news' },
        { label: 'Foro de soporte', href: '#faq' },
      ],
    },
  ];

  return (
    <footer className="w-full bg-slate-950 border-t border-white/5 pt-16 pb-8 relative overflow-hidden tech-dots">
      {/* Neon Gradient Separator Line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-aws-orange to-cyber-blue" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Logo & Newsletter Column (Col 5) */}
          <div className="md:col-span-5 space-y-6 text-left">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="relative">
                <Cloud className="w-8 h-8 text-aws-orange animate-pulse" />
                <Terminal className="w-4 h-4 text-cyber-blue absolute -bottom-1 -right-1" />
              </div>
              <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-white via-slate-200 to-aws-orange bg-clip-text text-transparent">
                AWS<span className="text-cyber-blue font-light">.NEXUS</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              La academia de cloud engineering de próxima generación. Prepárate con roadmaps, simulacros de examen y labs sandbox para aprobar tus certificaciones AWS.
            </p>

            {/* Newsletter form */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Boletín Cloud Intel</span>
              <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
                <input
                  type="email"
                  placeholder="Ingresa tu correo..."
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-4 py-2.5 rounded-lg border border-white/10 bg-slate-950 text-xs text-slate-200 focus:outline-none focus:border-aws-orange transition-all font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-aws-orange hover:bg-amber-500 text-black font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-orange-500/10 hover:shadow-orange-500/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  SUSCRIBIRSE
                </button>
              </form>
              {subscribed && (
                <span className="text-[10px] font-mono text-green-400 font-bold block animate-pulse">
                  ¡Suscripción exitosa! Revisa tu bandeja de entrada.
                </span>
              )}
            </div>
          </div>

          {/* Links Columns (Col 7) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-left">
            {footerLinks.map((col, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.items.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <a 
                        href={item.href} 
                        className="text-xs text-slate-400 hover:text-aws-orange transition-colors font-mono"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Socials & Rights Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
          <span>© {new Date().getFullYear()} AWS.NEXUS. Construido para el cloud del futuro.</span>
          
          {/* Social Icons list */}
          <div className="flex gap-4">
            {[
              { 
                href: 'https://github.com', 
                svg: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                )
              },
              { 
                href: 'https://twitter.com', 
                svg: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                )
              },
              { 
                href: 'https://linkedin.com', 
                svg: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                )
              },
              { 
                href: 'https://youtube.com', 
                svg: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                )
              },
              { 
                href: 'https://discord.com', 
                svg: <MessageSquare className="w-4 h-4" />
              },
            ].map((soc, idx) => (
              <a 
                key={idx} 
                href={soc.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded bg-white/5 border border-white/10 hover:border-aws-orange text-slate-400 hover:text-aws-orange transition-all flex items-center justify-center"
              >
                {soc.svg}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
