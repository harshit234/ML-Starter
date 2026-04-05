import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  BookOpen, 
  HelpCircle, 
  CreditCard, 
  FileText, 
  Trophy, 
  Menu, 
  X,
  ChevronRight,
  TrendingUp,
  Activity,
  Users,
  Maximize,
  GitBranch,
  Target,
  Minimize2,
  Layers,
  Scale
} from 'lucide-react';
import { cn } from './lib/utils';

// Pages
import Dashboard from './pages/Dashboard';
import AllTopics from './pages/AllTopics';
import Lesson from './pages/Lesson';
import CaseStudies from './pages/CaseStudies';
import Quiz from './pages/Quiz';
import Flashcards from './pages/Flashcards';
import CheatSheet from './pages/CheatSheet';

export default function App() {
  const [xp, setXp] = useState(() => {
    const saved = localStorage.getItem('ml-guru-xp');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('ml-guru-progress');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('ml-guru-xp', xp.toString());
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('ml-guru-progress', JSON.stringify(progress));
  }, [progress]);

  const addXp = (amount: number) => {
    setXp(prev => prev + amount);
  };

  const updateProgress = (topicId: string, value: number) => {
    setProgress((prev: any) => ({
      ...prev,
      [topicId]: Math.max(prev[topicId] || 0, value)
    }));
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex text-slate-900 font-sans">
        <Sidebar />
        <main className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b bg-white flex items-center justify-between px-8 sticky top-0 z-30">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                M
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800">ML Guru</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-semibold text-sm border border-indigo-100">
                <Trophy className="w-4 h-4" />
                <span>{xp} XP</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-slate-500 font-medium overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Harshit" alt="Avatar" />
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-8">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Dashboard xp={xp} progress={progress} />} />
                <Route path="/topics" element={<AllTopics progress={progress} />} />
                <Route path="/lesson/:topicId" element={<Lesson addXp={addXp} updateProgress={updateProgress} />} />
                <Route path="/case-studies" element={<CaseStudies />} />
                <Route path="/quiz" element={<Quiz addXp={addXp} />} />
                <Route path="/flashcards" element={<Flashcards addXp={addXp} />} />
                <Route path="/cheat-sheet" element={<CheatSheet />} />
              </Routes>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </Router>
  );
}

function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'All Topics', path: '/topics', icon: BookOpen },
    { name: 'Case Studies', path: '/case-studies', icon: FileText },
    { name: 'Quiz', path: '/quiz', icon: HelpCircle },
    { name: 'Flashcards', path: '/flashcards', icon: CreditCard },
    { name: 'Cheat Sheet', path: '/cheat-sheet', icon: FileText },
  ];

  return (
    <aside className={cn(
      "bg-white border-r transition-all duration-300 flex flex-col sticky top-0 h-screen z-40",
      isOpen ? "w-64" : "w-20"
    )}>
      <div className="p-6 flex items-center justify-between">
        {isOpen && <span className="font-bold text-slate-400 text-xs uppercase tracking-widest">Menu</span>}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-xl transition-all group",
                isActive 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
                  : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-600")} />
              {isOpen && <span className="font-medium">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <div className={cn(
          "bg-slate-900 rounded-2xl p-4 text-white relative overflow-hidden",
          !isOpen && "p-2 items-center flex justify-center"
        )}>
          {isOpen ? (
            <>
              <div className="relative z-10">
                <p className="text-xs text-slate-400 font-medium">PRO TIP</p>
                <p className="text-sm mt-1 leading-relaxed">Try the interactive demos to see ML in action!</p>
              </div>
              <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-indigo-500/20 rounded-full blur-2xl" />
            </>
          ) : (
            <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-xs font-bold">!</div>
          )}
        </div>
      </div>
    </aside>
  );
}
