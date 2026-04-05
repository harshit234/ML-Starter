import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Activity, 
  Users, 
  Maximize, 
  GitBranch, 
  Target, 
  Minimize2, 
  Layers,
  ChevronRight,
  Trophy,
  BookOpen,
  Star
} from 'lucide-react';
import { TOPICS, CASE_STUDIES } from '../data/topics';
import { cn } from '../lib/utils';

const ICON_MAP: any = {
  TrendingUp,
  Activity,
  Users,
  Maximize,
  GitBranch,
  Target,
  Minimize2,
  Layers
};

export default function Dashboard({ xp, progress }: { xp: number; progress: any }) {
  const stats = [
    { name: 'Total XP', value: xp, icon: Trophy, color: 'text-amber-500', bg: 'bg-amber-50' },
    { name: 'Topics Started', value: Object.keys(progress).length, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Completed', value: Object.values(progress).filter(v => (v as number) >= 100).length, icon: Star, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { name: 'Rank', value: xp > 1000 ? 'Expert' : xp > 500 ? 'Intermediate' : 'Beginner', icon: Target, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  ];

  const featuredCase = CASE_STUDIES[0];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <section className="relative bg-indigo-600 rounded-3xl p-10 text-white overflow-hidden shadow-xl shadow-indigo-200">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl font-bold mb-4 tracking-tight">Master Machine Learning, One Step at a Time.</h2>
          <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
            Interactive lessons, real-world case studies from top Indian startups, and hands-on demos to build your ML intuition.
          </p>
          <Link 
            to="/topics" 
            className="inline-flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg"
          >
            Start Learning <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/10 skew-x-12 translate-x-1/2" />
        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:block">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-64 h-64 border-4 border-white/20 rounded-full flex items-center justify-center"
          >
            <div className="w-48 h-48 border-4 border-white/10 rounded-full flex items-center justify-center">
              <div className="w-32 h-32 bg-white/20 rounded-full backdrop-blur-sm" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4"
          >
            <div className={cn("p-3 rounded-xl", stat.bg)}>
              <stat.icon className={cn("w-6 h-6", stat.color)} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.name}</p>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Topic Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-800">Popular Topics</h3>
            <Link to="/topics" className="text-indigo-600 font-semibold text-sm hover:underline">View All</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TOPICS.slice(0, 4).map((topic) => {
              const Icon = ICON_MAP[topic.icon];
              const prog = progress[topic.id] || 0;
              return (
                <Link 
                  key={topic.id}
                  to={`/lesson/${topic.id}`}
                  className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-indigo-50 transition-colors">
                      <Icon className="w-6 h-6 text-slate-400 group-hover:text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{topic.title}</h4>
                      <p className="text-xs text-slate-500">{topic.difficulty}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-indigo-600">{prog}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${prog}%` }}
                        className="h-full bg-indigo-600"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Featured Case Study */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800">Featured Case Study</h3>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="bg-indigo-50 p-8 flex items-center justify-center">
              <span className="text-6xl">{featuredCase.emoji}</span>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase">Real World</span>
                <span className="text-xs text-slate-400 font-medium">{featuredCase.algorithm}</span>
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-2">{featuredCase.company}: {featuredCase.problem}</h4>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                Learn how {featuredCase.company} uses {featuredCase.algorithm} to solve {featuredCase.problem.toLowerCase()} with a focus on {featuredCase.costStructure}.
              </p>
              <div className="mt-auto">
                <Link 
                  to="/case-studies"
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                >
                  Read Full Case <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
