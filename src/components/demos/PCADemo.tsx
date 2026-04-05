import { useState } from 'react';
import { motion } from 'motion/react';
import { Minimize2, Info, AlertTriangle } from 'lucide-react';

export default function PCADemo() {
  const [features, setFeatures] = useState(38);
  
  // Simulation of Variance Explained
  const variance = features === 4 ? 80.1 : features === 38 ? 100 : (features / 38) * 100;
  const interpretability = (1 - (features / 38)) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="space-y-10">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">PCA Dimensionality Explorer</h4>
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-10">
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-24 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-indigo-200">
                {features}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Features (D)</p>
                <p className="text-lg font-bold text-slate-800">{features === 4 ? 'Optimal Compression!' : 'Original Dataset'}</p>
              </div>
            </div>

            <div className="w-full space-y-4">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-600">Reduce to</span>
                <span className="text-indigo-600">{features} Components</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="38" 
                step="1" 
                value={features} 
                onChange={(e) => setFeatures(parseInt(e.target.value, 10))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>1 Component</span>
                <span>38 Components</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 space-y-6">
          <div className="flex items-center gap-2 text-indigo-900 font-bold">
            <Minimize2 className="w-5 h-5" /> Variance vs Interpretability
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-slate-400">Variance Explained</span>
                <span className="text-emerald-600">{variance.toFixed(1)}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${variance}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-slate-400">Interpretability Lost</span>
                <span className="text-rose-600">{interpretability.toFixed(1)}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${interpretability}%` }}
                  className="h-full bg-rose-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Razorpay PCA Case</h4>
          <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs">
              <Info className="w-4 h-4" /> Real World Reduction
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Original Features</span>
                <span className="font-bold text-slate-800">38 Features</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Reduced Features</span>
                <span className="font-bold text-emerald-600">4 Features</span>
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <p className="text-sm font-bold text-emerald-700">80.1% Variance Preserved</p>
                <p className="text-xs text-emerald-600 mt-1">BUT interpretability was lost.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl">
          <h4 className="font-bold text-indigo-400 uppercase tracking-widest text-xs">The Trade-off</h4>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-white">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              PCA is great for speed and visualization, but you can no longer say "Feature X caused this prediction" because the components are linear combinations of all features.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
