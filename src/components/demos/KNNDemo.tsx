import { useState } from 'react';
import { motion } from 'motion/react';
import { Info, Scale, Users } from 'lucide-react';

export default function KNNDemo() {
  const [k, setK] = useState(5);
  
  // Bias-Variance Tradeoff simulation
  const bias = (k / 30) * 100;
  const variance = (1 - (k / 30)) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="space-y-10">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">K-Value Explorer</h4>
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-10">
            <div className="flex items-center justify-center gap-4">
              <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-indigo-200">
                {k}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Neighbors (K)</p>
                <p className="text-lg font-bold text-slate-800">{k % 2 === 0 ? 'Even K (Risk of ties!)' : 'Odd K (Safe)'}</p>
              </div>
            </div>

            <div className="w-full space-y-4">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-600">Adjust K</span>
                <span className="text-indigo-600">{k}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="30" 
                step="1" 
                value={k} 
                onChange={(e) => setK(parseInt(e.target.value, 10))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>K=1 (Overfit)</span>
                <span>K=30 (Underfit)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 space-y-6">
          <div className="flex items-center gap-2 text-indigo-900 font-bold">
            <Scale className="w-5 h-5" /> Bias-Variance Trade-off
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-slate-400">Bias (Underfitting)</span>
                <span className="text-rose-600">{bias.toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${bias}%` }}
                  className="h-full bg-rose-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-slate-400">Variance (Overfitting)</span>
                <span className="text-indigo-600">{variance.toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${variance}%` }}
                  className="h-full bg-indigo-600"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">KNN Checklist</h4>
          <div className="grid grid-cols-1 gap-4">
            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 mb-1">Feature Scaling</h5>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Crucial! Euclidean distance is dominated by large-scale features (e.g., Salary vs Age).
                </p>
              </div>
            </div>
            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 mb-1">Odd K Rule</h5>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Always use an odd K for binary classification to prevent 50/50 ties in voting.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl">
          <h4 className="font-bold text-indigo-400 uppercase tracking-widest text-xs">Prediction Speed</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">KNN Speed (O(n*d))</span>
              <span className="font-bold text-rose-400">Slow (Linear)</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-rose-500 w-full" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed italic">
              KNN must compare the new point with EVERY training point. This makes it very slow for large datasets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
