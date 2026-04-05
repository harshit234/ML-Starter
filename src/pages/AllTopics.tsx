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
  Scale,
  ChevronRight,
  Clock,
  BarChart
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { cn } from '../lib/utils';

const ICON_MAP: any = {
  TrendingUp,
  Activity,
  Users,
  Maximize,
  GitBranch,
  Target,
  Minimize2,
  Layers,
  Scale
};

export default function AllTopics({ progress }: { progress: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">All Learning Topics</h2>
          <p className="text-slate-500 mt-2 leading-relaxed">
            From basic linear models to advanced ensemble techniques. Each topic includes interactive demos and real-world cases.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <BarChart className="w-4 h-4 text-indigo-600" />
            <span>{TOPICS.length} Topics</span>
          </div>
          <div className="w-px h-4 bg-slate-200" />
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Clock className="w-4 h-4 text-indigo-600" />
            <span>~12h Content</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOPICS.map((topic, i) => {
          const Icon = ICON_MAP[topic.icon];
          const prog = progress[topic.id] || 0;
          const isCompleted = prog >= 100;

          return (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link 
                to={`/lesson/${topic.id}`}
                className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-full overflow-hidden"
              >
                <div className="p-8 flex-1">
                  <div className="flex items-start justify-between mb-6">
                    <div className={cn(
                      "p-4 rounded-2xl transition-colors",
                      isCompleted ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100"
                    )}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      topic.difficulty === 'Beginner' ? "bg-emerald-100 text-emerald-700" :
                      topic.difficulty === 'Intermediate' ? "bg-amber-100 text-amber-700" :
                      "bg-rose-100 text-rose-700"
                    )}>
                      {topic.difficulty}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{topic.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8">
                    {topic.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-400 uppercase tracking-widest">Progress</span>
                      <span className={isCompleted ? "text-emerald-600" : "text-indigo-600"}>{prog}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${prog}%` }}
                        className={cn("h-full", isCompleted ? "bg-emerald-500" : "bg-indigo-600")}
                      />
                    </div>
                  </div>
                </div>

                <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between group-hover:bg-indigo-50 transition-colors">
                  <span className="text-sm font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">
                    {isCompleted ? 'Review Lesson' : prog > 0 ? 'Continue' : 'Start Learning'}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
