import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  HelpCircle, 
  ChevronRight, 
  Trophy, 
  Star, 
  CheckCircle2, 
  XCircle,
  RotateCcw,
  Info
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { cn } from '../lib/utils';

export default function Quiz({ addXp }: { addXp: (amount: number) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(index);
    if (index === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
      addXp(20);
    }

    setTimeout(() => {
      if (currentIndex < QUIZ_QUESTIONS.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
        setShowHint(false);
      } else {
        setIsFinished(true);
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }, 2200);
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
    setShowHint(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center space-y-10 py-12"
      >
        <div className="relative inline-block">
          <div className="w-48 h-48 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-indigo-200">
            <Trophy className="w-24 h-24" />
          </div>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="absolute -right-4 -top-4 w-16 h-16 bg-amber-400 rounded-full border-4 border-white flex items-center justify-center text-white shadow-lg"
          >
            <Star className="w-8 h-8 fill-white" />
          </motion.div>
        </div>

        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-slate-800 tracking-tight">Quiz Completed!</h2>
          <p className="text-slate-500 text-lg">
            You scored <span className="font-bold text-indigo-600">{score}</span> out of <span className="font-bold text-slate-800">{QUIZ_QUESTIONS.length}</span>
          </p>
          <div className="text-6xl font-black text-indigo-600">{percentage}%</div>
          <p className="text-2xl font-bold text-slate-700">
            {percentage >= 90 ? '🔥 ML Master!' : percentage >= 70 ? '🌟 Great Job!' : '📚 Keep Learning!'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <button 
            onClick={resetQuiz}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            <RotateCcw className="w-5 h-5" /> Try Again
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-slate-800 px-8 py-4 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 transition-all">
            Share Result
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-3xl mx-auto space-y-10"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">ML Mastery Quiz</h2>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{currentQuestion.topic}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Score</p>
          <p className="text-xl font-bold text-indigo-600">{score} / {QUIZ_QUESTIONS.length}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span>Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}</span>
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

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-10 space-y-10">
        <h3 className="text-2xl font-bold text-slate-800 leading-tight">
          {currentQuestion.question}
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {currentQuestion.options.map((option, i) => {
            const isSelected = selectedOption === i;
            const isCorrect = i === currentQuestion.correctAnswer;
            const isWrong = isSelected && !isCorrect;

            return (
              <button
                key={i}
                onClick={() => handleOptionClick(i)}
                disabled={selectedOption !== null}
                className={cn(
                  "w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center justify-between group",
                  selectedOption === null 
                    ? "border-slate-100 hover:border-indigo-600 hover:bg-indigo-50" 
                    : isCorrect 
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700" 
                      : isWrong 
                        ? "border-rose-500 bg-rose-50 text-rose-700" 
                        : "border-slate-100 opacity-50"
                )}
              >
                <span className="font-bold text-lg">{option}</span>
                {selectedOption !== null && (
                  isCorrect ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : 
                  isWrong ? <XCircle className="w-6 h-6 text-rose-500" /> : null
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button 
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-2 text-indigo-600 font-bold text-sm hover:underline"
          >
            <Info className="w-4 h-4" /> {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
          {selectedOption !== null && (
            <div className="flex items-center gap-2 text-slate-400 font-bold text-sm animate-pulse">
              Next Question <ChevronRight className="w-4 h-4" />
            </div>
          )}
        </div>

        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-amber-50 p-4 rounded-2xl border border-amber-100 text-amber-800 text-sm font-medium"
            >
              <p className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {currentQuestion.hint}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
