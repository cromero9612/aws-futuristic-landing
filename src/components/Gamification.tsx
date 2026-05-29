import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Flame, Check, X, ShieldCheck, 
  RefreshCw, Star 
} from 'lucide-react';

interface LeaderboardUser {
  rank: number;
  name: string;
  level: number;
  xp: number;
  streak: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export default function Gamification() {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [streakDays, setStreakDays] = useState<boolean[]>([true, true, true, true, true, false, false]); // Mon-Sun

  const quizQuestion = {
    q: 'Necesitas diseñar una capa de base de datos altamente disponible y de baja latencia para un feed de red social. El esquema es muy dinámico con datos clave-valor y los requisitos de escalado de lectura/escritura son impredecibles. ¿Qué base de datos AWS es la más adecuada?',
    options: [
      { text: 'Amazon RDS para PostgreSQL con Read Replicas', isCorrect: false },
      { text: 'Amazon DynamoDB con On-Demand Capacity Mode', isCorrect: true },
      { text: 'Amazon Redshift con clustering Auto-WLM', isCorrect: false },
      { text: 'Amazon Aurora Serverless con bases de datos globales', isCorrect: false }
    ],
    explanation: 'DynamoDB es una base de datos NoSQL clave-valor diseñada para latencia de un solo dígito en milisegundos a escala. El modo On-Demand acomoda dinámicamente picos de lectura/escritura impredecibles sin ajuste manual.'
  };

  const users: LeaderboardUser[] = [
    { rank: 1, name: 'cloud_ninja', level: 45, xp: 12450, streak: 45, avatar: '🥷' },
    { rank: 2, name: 's3_bucket_chef', level: 41, xp: 10820, streak: 22, avatar: '👨‍🍳' },
    { rank: 3, name: 'terraform_maestro', level: 38, xp: 9540, streak: 14, avatar: '🧙‍♂️' },
    { rank: 4, name: 'aws_pioneer (Tú)', level: 12, xp: 2450, streak: 5, avatar: '🚀', isCurrentUser: true },
    { rank: 5, name: 'lambda_loop_runner', level: 32, xp: 7890, streak: 9, avatar: '🏃' },
  ];

  const handleAnswerSubmit = (optionIndex: number) => {
    if (selectedOption !== null) return; // Answer already selected
    setSelectedOption(optionIndex);
    setShowExplanation(true);
    if (quizQuestion.options[optionIndex].isCorrect) {
      setQuizScore(prev => prev + 100);
      // Mark today (Friday / index 4) as true or toggle streak check
      setStreakDays(prev => {
        const newStreaks = [...prev];
        newStreaks[5] = true; // Complete next day
        return newStreaks;
      });
    }
  };

  const resetQuiz = () => {
    setSelectedOption(null);
    setShowExplanation(false);
  };

  return (
    <section id="labs" className="py-24 relative overflow-hidden tech-dots border-t border-white/5">
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] glow-radial-orange opacity-40 pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 text-cyber-blue text-xs font-semibold uppercase tracking-widest text-glow-blue">
            <Trophy className="w-3.5 h-3.5" />
            Motor de Gamificación
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Desafíos Diarios y Clasificaciones
          </h2>
          <p className="text-slate-400">
            Gamifica tu aprendizaje AWS. Pon a prueba tu conocimiento cloud en micro-escenarios diarios, mantén tu racha de estudio y escala al top de las clasificaciones.
          </p>
        </div>

        {/* Gamification Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Daily Quiz challenge panel (Col 7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-aws-orange/10 to-transparent pointer-events-none" />
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono font-bold tracking-widest text-aws-orange uppercase flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-aws-orange" />
                  Desafío Diario de Escenario
                </span>
                <span className="text-xs font-mono text-slate-500">EXPIRA EN: 14h 22m</span>
              </div>

              {/* Quiz Body */}
              <div className="space-y-4">
                <h3 className="text-sm sm:text-base font-bold text-slate-200 leading-relaxed font-mono">
                  {quizQuestion.q}
                </h3>

                <div className="space-y-2.5">
                  {quizQuestion.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = opt.isCorrect;
                    
                    let cardStyle = 'border-white/5 hover:bg-white/[0.02] text-slate-400';
                    if (selectedOption !== null) {
                      if (isCorrect) {
                        cardStyle = 'bg-green-500/10 border-green-500/50 text-green-400';
                      } else if (isSelected) {
                        cardStyle = 'bg-red-500/10 border-red-500/50 text-red-400';
                      } else {
                        cardStyle = 'border-white/5 opacity-50 text-slate-500 cursor-not-allowed';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={selectedOption !== null}
                        onClick={() => handleAnswerSubmit(idx)}
                        className={`w-full p-4 rounded-xl border text-xs sm:text-sm font-medium text-left flex items-center justify-between transition-all ${cardStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center border font-mono text-xs ${
                            selectedOption !== null && isCorrect
                              ? 'bg-green-500 border-green-500 text-black font-bold'
                              : selectedOption !== null && isSelected
                                ? 'bg-red-500 border-red-500 text-white font-bold'
                                : 'border-slate-800 text-slate-500'
                          }`}>
                            {selectedOption !== null && isCorrect ? <Check className="w-3.5 h-3.5 text-black stroke-[3px]" /> :
                             selectedOption !== null && isSelected ? <X className="w-3.5 h-3.5 text-white stroke-[3px]" /> :
                             idx + 1}
                          </span>
                          <span>{opt.text}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Box */}
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-5 rounded-xl border border-white/5 bg-slate-950/80 space-y-2 mt-4 overflow-hidden"
                    >
                      <h4 className="text-xs font-mono font-bold text-aws-orange flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-aws-orange" />
                        Explicación del Escenario
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {quizQuestion.explanation}
                      </p>
                      <div className="pt-2 flex justify-between items-center">
                        <span className="text-[10px] font-mono text-green-400 font-bold">+100 XP OBTENIDOS</span>
                        <button 
                          onClick={resetQuiz} 
                          className="flex items-center gap-1 px-3 py-1 rounded border border-white/10 hover:border-aws-orange text-[10px] font-mono font-bold text-slate-400 hover:text-aws-orange transition-colors"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Reintentar Escenario
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Streak Tracker panel */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 text-left flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-orange-500/10 border border-orange-500/20 glow-orange">
                  <Flame className="w-8 h-8 text-aws-orange animate-pulse" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Tu Racha de Estudio</h4>
                  <p className="text-xs text-slate-400">Completa escenarios diarios para acumular multiplicadores.</p>
                </div>
              </div>
              
              {/* Streak Days */}
              <div className="flex gap-2 font-mono">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <span className="text-[9px] text-slate-500 uppercase">{day}</span>
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center border text-[10px] font-bold ${
                      streakDays[idx]
                        ? 'bg-aws-orange border-aws-orange text-black font-bold shadow-md shadow-orange-500/15'
                        : 'border-slate-800 text-slate-650 bg-slate-950/20'
                    }`}>
                      {streakDays[idx] ? <Check className="w-3.5 h-3.5 text-black stroke-[3px]" /> : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leaderboard panel (Col 5) */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-2xl p-6 border border-white/10 text-left space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-mono font-bold tracking-widest text-cyber-blue uppercase flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-cyber-blue" />
                  Clasificación Nexus
                </h3>
                <span className="text-[10px] font-mono text-slate-500">LIGA GLOBAL</span>
              </div>

              {quizScore > 0 && (
                <div className="p-3.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-aws-orange text-xs font-mono font-bold flex justify-between items-center animate-pulse">
                  <span>TU PUNTUACIÓN:</span>
                  <span>+{quizScore} XP</span>
                </div>
              )}

              {/* Leaderboard Users */}
              <div className="space-y-2.5">
                {users.map((user) => (
                  <div 
                    key={user.rank}
                    className={`p-3.5 rounded-xl border flex items-center justify-between transition-colors ${
                      user.isCurrentUser
                        ? 'bg-aws-orange/10 border-aws-orange/40 neon-border-orange'
                        : 'bg-white/[0.02] border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Rank indicator */}
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                        user.rank === 1 ? 'bg-amber-400 text-black' :
                        user.rank === 2 ? 'bg-slate-350 text-black' :
                        user.rank === 3 ? 'bg-amber-600 text-black' :
                        'text-slate-500 border border-slate-800'
                      }`}>
                        {user.rank}
                      </span>
                      
                      {/* Avatar & Name */}
                      <span className="text-lg">{user.avatar}</span>
                      <div>
                        <h4 className="text-xs font-bold text-white font-mono">{user.name}</h4>
                        <p className="text-[10px] text-slate-500 font-mono">NIVEL {user.level}</p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-right">
                      <div>
                        <p className="text-xs font-bold text-slate-200 font-mono">{user.xp.toLocaleString()} XP</p>
                        <p className="text-[9px] text-slate-500 font-mono">Puntos Totales</p>
                      </div>
                      <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-2 py-1 rounded-md text-glow-orange text-[10px] font-mono font-bold text-aws-orange">
                        <Flame className="w-3 h-3 fill-current" />
                        {user.streak}d
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-gradient-to-br from-cyber-blue/5 to-purple-500/5 border border-cyber-blue/15 flex justify-between items-center text-xs">
                <span className="text-slate-400 flex items-center gap-1">
                  <Star className="w-4 h-4 text-cyber-blue fill-current animate-pulse" />
                  La liga diaria cierra a medianoche.
                </span>
                <span className="text-cyber-blue font-bold font-mono">MÁS LIGAS →</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
