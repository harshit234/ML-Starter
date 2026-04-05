import { useState } from 'react';
import { motion } from 'motion/react';
import { GitBranch, Info, AlertTriangle } from 'lucide-react';

export default function DecisionTreeDemo() {
  const [class1Percent, setClass1Percent] = useState(50);
  
  const p1 = class1Percent / 100;
  const p0 = 1 - p1;
  const gini = 1 - (Math.pow(p0, 2) + Math.pow(p1, 2));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="space-y-10">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Gini Impurity Explorer</h4>
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-10">
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-24 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-indigo-200">
                {gini.toFixed(3)}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Gini Impurity</p>
                <p className="text-lg font-bold text-slate-800">{gini === 0 ? 'Pure Node' : gini === 0.5 ? 'Maximum Mixed' : 'Impure Node'}</p>
              </div>
            </div>

            <div className="w-full space-y-4">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-600">Class 1 Percentage</span>
                <span className="text-indigo-600">{class1Percent}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                step="1" 
                value={class1Percent} 
                onChange={(e) => setClass1Percent(parseInt(e.target.value, 10))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>0% (Pure Class 0)</span>
                <span>50% (Mixed)</span>
                <span>100% (Pure Class 1)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 space-y-6">
          <div className="flex items-center gap-2 text-indigo-900 font-bold">
            <GitBranch className="w-5 h-5" /> Decision Logic
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-2xl border border-indigo-100 shadow-sm flex items-center justify-between">
              <span className="text-sm font-bold text-slate-600">Gini = 0</span>
              <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Best Split</span>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-indigo-100 shadow-sm flex items-center justify-between">
              <span className="text-sm font-bold text-slate-600">Gini = 0.5</span>
              <span className="text-rose-600 font-bold text-sm uppercase tracking-widest">Worst Split</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Razorpay Fraud Overfit Case</h4>
          <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-rose-600 font-bold uppercase tracking-widest text-xs">
              <AlertTriangle className="w-4 h-4" /> Overfitting Alert
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-slate-400">Training Accuracy</span>
                  <span className="text-emerald-600">99.8%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[99.8%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-slate-400">Validation Accuracy</span>
                  <span className="text-rose-600">90.1%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 w-[90.1%]" />
                </div>
              </div>
              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                <p className="text-sm font-bold text-rose-700">Gap = 9.7% (OVERFIT)</p>
                <p className="text-xs text-rose-600 mt-1">Fix: max_depth, min_samples_split</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl">
          <h4 className="font-bold text-indigo-400 uppercase tracking-widest text-xs">The "Greedy" Nature</h4>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-white">
              <Info className="w-6 h-6" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Trees will keep splitting until every leaf is pure. This leads to high variance. Pruning is essential to force the tree to generalize.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
