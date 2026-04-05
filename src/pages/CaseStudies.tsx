import { motion } from 'motion/react';
import { 
  Briefcase, 
  Search, 
  ArrowRight, 
  TrendingUp, 
  Activity, 
  Users, 
  Maximize, 
  GitBranch, 
  Target, 
  Minimize2, 
  Layers
} from 'lucide-react';
import { CASE_STUDIES } from '../data/topics';
import { cn } from '../lib/utils';

export default function CaseStudies() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Real-World Case Studies</h2>
          <p className="text-slate-500 mt-2 leading-relaxed">
            See how top Indian startups like Swiggy, Flipkart, and Razorpay use Machine Learning to solve complex business problems.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Briefcase className="w-4 h-4 text-indigo-600" />
            <span>8 Case Studies</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {CASE_STUDIES.map((study, i) => (
          <motion.div
            key={study.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all group"
          >
            <div className="p-8 bg-indigo-50 flex items-center justify-between group-hover:bg-indigo-100 transition-colors">
              <span className="text-5xl">{study.emoji}</span>
              <div className="text-right">
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Algorithm</p>
                <p className="text-lg font-bold text-slate-800">{study.algorithm}</p>
              </div>
            </div>
            
            <div className="p-8 space-y-6 flex-1">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{study.company}</h3>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">Problem</span>
                  <p className="text-slate-600 font-medium">{study.problem}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Cost Structure</p>
                  <p className="text-sm font-bold text-slate-700">{study.costStructure}</p>
                </div>
                <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                  <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Key Insight</p>
                  <p className="text-sm font-bold text-indigo-700">{study.keyInsight}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-sm text-slate-500 leading-relaxed italic">
                  "By applying {study.algorithm}, {study.company} was able to optimize their {study.problem.toLowerCase()} strategy, resulting in significant cost savings and improved user experience."
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
