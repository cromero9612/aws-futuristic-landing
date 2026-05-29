import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, Filter, BookOpen, ChevronLeft, Shuffle } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { getFlashcardsByCert, getAllCategories, type Flashcard } from '../data/flashcards';
import { certifications } from '../data/certifications';

interface FlashcardsPageProps {
  certId: string;
}

const categoryLabels: Record<Flashcard['category'], string> = {
  limits: 'Límites y Números',
  comparisons: 'Comparaciones',
  concepts: 'Conceptos Clave',
  tips: 'Tips de Examen',
  services: 'Servicios AWS',
};

const categoryColors: Record<Flashcard['category'], string> = {
  limits: 'bg-aws-orange/20 text-aws-orange border-aws-orange/30',
  comparisons: 'bg-cyber-blue/20 text-cyber-blue border-cyber-blue/30',
  concepts: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  tips: 'bg-green-500/20 text-green-400 border-green-500/30',
  services: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlashcardsPage({ certId }: FlashcardsPageProps) {
  const { goBack } = useNavigation();
  const cert = certifications.find(c => c.id === certId);
  const allCards = getFlashcardsByCert(certId);
  const categories = getAllCategories();

  const [selectedCategories, setSelectedCategories] = useState<Set<Flashcard['category']>>(
    new Set(categories)
  );
  const [deck, setDeck] = useState<Flashcard[]>(() => shuffle(allCards));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownIds, setKnownIds] = useState<Set<string>>(new Set());
  const [showFilter, setShowFilter] = useState(false);

  const filteredDeck = deck.filter(c => selectedCategories.has(c.category));
  const current = filteredDeck[currentIndex] ?? null;
  const progress = filteredDeck.length > 0 ? ((currentIndex + 1) / filteredDeck.length) * 100 : 0;

  const toggleCategory = useCallback((cat: Flashcard['category']) => {
    setSelectedCategories(prev => {
      const next = new Set(prev);
      if (next.has(cat)) {
        if (next.size > 1) next.delete(cat);
      } else {
        next.add(cat);
      }
      return next;
    });
    setCurrentIndex(0);
    setIsFlipped(false);
  }, []);

  const reshuffle = useCallback(() => {
    setDeck(shuffle(allCards.filter(c => selectedCategories.has(c.category))));
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownIds(new Set());
  }, [allCards, selectedCategories]);

  const next = useCallback(() => {
    if (currentIndex < filteredDeck.length - 1) {
      setCurrentIndex(i => i + 1);
      setIsFlipped(false);
    }
  }, [currentIndex, filteredDeck.length]);

  const prev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
      setIsFlipped(false);
    }
  }, [currentIndex]);

  const markKnown = useCallback(() => {
    if (current) {
      setKnownIds(prev => new Set([...prev, current.id]));
      next();
    }
  }, [current, next]);

  if (!cert) return null;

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
              Flashcards — {cert.code}
            </h1>
            <p className="text-sm text-slate-400">{filteredDeck.length} tarjetas · {knownIds.size} dominadas</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilter(f => !f)}
              className={`p-2 rounded-lg border transition-colors ${showFilter ? 'border-aws-orange/60 text-aws-orange bg-aws-orange/10' : 'border-slate-700 text-slate-400 hover:text-slate-200'}`}
            >
              <Filter className="w-4 h-4" />
            </button>
            <button
              onClick={reshuffle}
              className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
              title="Barajar tarjetas"
            >
              <Shuffle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category filter */}
        <AnimatePresence>
          {showFilter && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-800"
            >
              <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                      selectedCategories.has(cat)
                        ? categoryColors[cat]
                        : 'border-slate-700 text-slate-500 bg-slate-800/30'
                    }`}
                  >
                    {categoryLabels[cat]}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress bar */}
        <div className="h-1 bg-slate-800">
          <motion.div
            className="h-full bg-gradient-to-r from-aws-orange to-cyber-blue"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 100 }}
          />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-10">
        {filteredDeck.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No hay tarjetas para las categorías seleccionadas.</p>
          </div>
        ) : (
          <>
            {/* Counter */}
            <p className="text-center text-slate-500 text-sm mb-6">
              {currentIndex + 1} / {filteredDeck.length}
            </p>

            {/* Flashcard */}
            <div
              className="cursor-pointer select-none"
              onClick={() => setIsFlipped(f => !f)}
              style={{ perspective: '1200px' }}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.5, type: 'spring', stiffness: 120, damping: 16 }}
                style={{ transformStyle: 'preserve-3d', position: 'relative', minHeight: 280 }}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 backface-hidden"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="glass-panel rounded-2xl p-8 h-full min-h-[280px] flex flex-col justify-between border border-slate-700/50 shadow-xl">
                    <div className="flex justify-between items-start gap-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs border font-medium ${current ? categoryColors[current.category] : ''}`}>
                        {current ? categoryLabels[current.category] : ''}
                      </span>
                      <span className="text-slate-600 text-xs">Toca para ver respuesta</span>
                    </div>
                    <p className="text-xl font-semibold text-slate-100 text-center leading-relaxed mt-4">
                      {current?.front}
                    </p>
                    <div />
                  </div>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="glass-panel rounded-2xl p-8 h-full min-h-[280px] flex flex-col justify-between border border-cyber-blue/30 shadow-xl bg-cyber-blue/5">
                    <div className="flex justify-between items-start gap-3">
                      <span className="text-cyber-blue text-xs font-medium">Respuesta</span>
                      <span className="text-slate-600 text-xs">Toca para ocultar</span>
                    </div>
                    <pre className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-sans mt-4 flex-1">
                      {current?.back}
                    </pre>
                    <div />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-8 gap-3">
              <button
                onClick={prev}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </button>

              {isFlipped && current && (
                <motion.button
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  onClick={markKnown}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    knownIds.has(current.id)
                      ? 'bg-green-500/20 border border-green-500/40 text-green-400'
                      : 'bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20'
                  }`}
                >
                  {knownIds.has(current.id) ? '✓ Dominada' : '✓ La sé'}
                </motion.button>
              )}

              <button
                onClick={next}
                disabled={currentIndex === filteredDeck.length - 1}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                Siguiente
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Reset */}
            {currentIndex === filteredDeck.length - 1 && isFlipped && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 text-center"
              >
                <p className="text-slate-400 text-sm mb-3">
                  {knownIds.size} de {filteredDeck.length} tarjetas dominadas
                </p>
                <button
                  onClick={reshuffle}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-aws-orange/10 border border-aws-orange/30 text-aws-orange hover:bg-aws-orange/20 transition-all text-sm font-medium"
                >
                  <RotateCcw className="w-4 h-4" />
                  Repetir
                </button>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
