import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Info, Zap, BarChart3 } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function EnsembleDemo() {
  const [model, setModel] = useState<'rf' | 'xgb' | 'lgbm'>('lgbm');
  
  const stats = {
    rf: { speed: 14, f1: 0.71, auc: 0.89, latency: '3.5hr/day' },
    xgb: { speed: 21, f1: 0.72, auc: 0.91, latency: '5.25hr/day' },
    lgbm: { speed: 5, f1: 0.735, auc: 0.938, latency: '1.25hr/day' }
  };

  const current = stats[model];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="space-y-10">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Ensemble Model Comparison</h4>
          <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
            <button
              onClick={() => setModel('rf')}
              className={cn(
                "px-6 py-3 rounded-xl font-bold text-sm transition-all",
                model === 'rf' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              Random Forest
            </button>
            <button
              onClick={() => setModel('xgb')}
              className={cn(
                "px-6 py-3 rounded-xl font-bold text-sm transition-all",
                model === 'xgb' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              XGBoost
            </button>
            <button
              onClick={() => setModel('lgbm')}
              className={cn(
                "px-6 py-3 rounded-xl font-bold text-sm transition-all",
                model === 'lgbm' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              LightGBM
            </button>
          </div>

          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-10">
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-24 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-indigo-200">
                {current.speed}ms
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Inference Speed</p>
                <p className="text-lg font-bold text-slate-800">{model === 'lgbm' ? 'Lightning Fast!' : 'Standard Speed'}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-slate-400">F1-Score</span>
                  <span className="text-emerald-600">{current.f1}</span>
                </div>
                <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${current.f1 * 100}%` }}
                    className="h-full bg-emerald-500"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-slate-400">ROC-AUC</span>
                  <span className="text-indigo-600">{current.auc}</span>
                </div>
                <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${current.auc * 100}%` }}
                    className="h-full bg-indigo-600"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 space-y-6">
          <div className="flex items-center gap-2 text-indigo-900 font-bold">
            <Zap className="w-5 h-5" /> Razorpay Fraud Case
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-2xl border border-indigo-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Daily Transactions</p>
              <p className="text-lg font-bold text-slate-800">900,000</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-indigo-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Daily Latency</p>
              <p className="text-lg font-bold text-indigo-600">{current.latency}</p>
            </div>
            <p className="text-xs text-indigo-700 leading-relaxed font-medium italic">
              "For 900k daily transactions, LightGBM saves hours of processing time compared to XGBoost."
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Feature Importance</h4>
          <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs">
              <BarChart3 className="w-4 h-4" /> Top Features
            </div>
            <div className="space-y-4">
              {[
                { name: 'Transaction Amount', val: 85 },
                { name: 'Merchant Category', val: 62 },
                { name: 'Time of Day', val: 45 },
                { name: 'User Location', val: 38 }
              ].map(f => (
                <div key={f.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-600">{f.name}</span>
                    <span className="text-slate-400">{f.val}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-400" style={{ width: `${f.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-600 shrink-0" />
              <p className="text-xs text-amber-800 leading-relaxed font-medium">
                Warning: Feature Importance indicates predictive power, NOT causation. A feature can be important but not the cause.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl">
          <h4 className="font-bold text-indigo-400 uppercase tracking-widest text-xs">Bagging vs Boosting</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Bagging (RF)</p>
              <p className="text-sm text-slate-300">Parallel models. Reduces <span className="text-white font-bold">Variance</span>.</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Boosting (XGB)</p>
              <p className="text-sm text-slate-300">Sequential models. Reduces <span className="text-white font-bold">Bias</span>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
