import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, 
  ChevronLeft, 
  ChevronRight, 
  RotateCw, 
  Trophy,
  Star
} from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { cn } from '../lib/utils';

export default function Flashcards({ addXp }: { addXp: (amount: number) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const handleFlip = () => {
    if (!isFlipped) {
      if (!flippedCards.has(currentIndex)) {
        addXp(15);
        setFlippedCards(prev => new Set(prev).add(currentIndex));
      } else {
        addXp(2);
      }
    }
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % FLASHCARDS.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + FLASHCARDS.length) % FLASHCARDS.length);
  };

  const currentCard = FLASHCARDS[currentIndex];
  const progress = ((currentIndex + 1) / FLASHCARDS.length) * 100;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto space-y-10"
    >
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">ML Flashcards</h2>
        <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
          Quickly review key formulas and concepts. Flip to reveal the answer and earn XP!
        </p>
      </div>

      <div className="flex flex-col items-center gap-8">
        <div className="w-full max-w-md perspective-1000">
          <motion.div
            className="relative w-full h-80 cursor-pointer preserve-3d transition-all duration-500"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            onClick={handleFlip}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-indigo-100 shadow-xl flex flex-col items-center justify-center p-10 text-center">
              <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600 mb-6">
                <CreditCard className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 leading-tight">
                {currentCard.front}
              </h3>
              <p className="text-slate-400 text-sm mt-8 font-medium flex items-center gap-2">
                <RotateCw className="w-4 h-4" /> Click to reveal
              </p>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden bg-indigo-600 rounded-3xl shadow-xl flex flex-col items-center justify-center p-10 text-center text-white rotate-y-180">
              <div className="p-4 bg-white/20 rounded-2xl text-white mb-6">
                <Star className="w-8 h-8 fill-white" />
              </div>
              <p className="text-2xl font-bold leading-relaxed">
                {currentCard.back}
              </p>
              <div className="mt-8 flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-bold">
                <Trophy className="w-4 h-4" /> +15 XP Earned
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={handlePrev}
            className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="text-center min-w-[100px]">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Card</p>
            <p className="text-xl font-bold text-slate-800">{currentIndex + 1} / {FLASHCARDS.length}</p>
          </div>

          <button 
            onClick={handleNext}
            className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="w-full max-w-md space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-indigo-600"
            />
          </div>
        </div>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </motion.div>
  );
}
