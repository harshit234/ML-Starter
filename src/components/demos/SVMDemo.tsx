import { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize, Info, Activity } from 'lucide-react';

export default function SVMDemo() {
  const [c, setC] = useState(1);
  
  // Simulation of margin and overfitting
  const marginWidth = 100 / (c + 1);
  const overfitRisk = (c / 200) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="space-y-10">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">C Hyperparameter Explorer</h4>
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-10">
            <div className="flex items-center justify-center gap-4">
              <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-indigo-200">
                {c}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Regularization (C)</p>
                <p className="text-lg font-bold text-slate-800">{c < 10 ? 'Soft Margin' : 'Hard Margin'}</p>
              </div>
            </div>

            <div className="w-full space-y-4">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-600">Adjust C</span>
                <span className="text-indigo-600">{c}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="200" 
                step="1" 
                value={c} 
                onChange={(e) => setC(parseInt(e.target.value, 10))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>C=1 (Wide Margin)</span>
                <span>C=200 (Strict)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 space-y-6">
          <div className="flex items-center gap-2 text-indigo-900 font-bold">
            <Maximize className="w-5 h-5" /> Margin vs Overfitting
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-slate-400">Margin Width</span>
                <span className="text-emerald-600">{marginWidth.toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${marginWidth}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-slate-400">Overfitting Risk</span>
                <span className="text-rose-600">{overfitRisk.toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${overfitRisk}%` }}
                  className="h-full bg-rose-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Practo Cardiac Risk Case</h4>
          <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs">
              <Activity className="w-4 h-4" /> Real World Performance
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Dataset Size</span>
                <span className="font-bold text-slate-800">4.2L Records</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Latency Target</span>
                <span className="font-bold text-emerald-600">&lt; 30ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Recommended Kernel</span>
                <span className="font-bold text-indigo-600">RBF Kernel</span>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <p className="text-sm text-slate-500 leading-relaxed italic">
                "For Practo's large dataset, SVM's prediction speed (O(sv*d)) beats KNN (O(n*d)) by focusing only on support vectors."
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl">
          <h4 className="font-bold text-indigo-400 uppercase tracking-widest text-xs">Support Vectors</h4>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-white">
              <Maximize className="w-6 h-6" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Only the points closest to the boundary (Support Vectors) define the model. All other points can be ignored during prediction!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
