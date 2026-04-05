import { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, Info, TrendingUp } from 'lucide-react';

export default function LogisticRegressionDemo() {
  const [z, setZ] = useState(0);
  const sigmoid = (val: number) => 1 / (1 + Math.exp(-val));
  const prob = sigmoid(z);

  const swiggyCases = [
    { id: 'D-1092', z: -1.2, prob: sigmoid(-1.2) },
    { id: 'D-7745', z: 1.6, prob: sigmoid(1.6) }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="space-y-10">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Sigmoid Function Explorer</h4>
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 flex flex-col items-center justify-center space-y-8">
            <div className="relative w-full h-40 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <TrendingUp className="w-full h-full" />
              </div>
              <div className="text-center space-y-2 relative z-10">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Probability (P)</p>
                <p className="text-6xl font-black text-indigo-600">{(prob * 100).toFixed(1)}%</p>
              </div>
            </div>

            <div className="w-full space-y-4">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-600">Input (z)</span>
                <span className="text-indigo-600">{z.toFixed(1)}</span>
              </div>
              <input 
                type="range" 
                min="-6" 
                max="6" 
                step="0.1" 
                value={z} 
                onChange={(e) => setZ(parseFloat(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>-6 (Strong No)</span>
                <span>0 (50/50)</span>
                <span>+6 (Strong Yes)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 space-y-4">
          <div className="flex items-center gap-2 text-indigo-900 font-bold">
            <Activity className="w-5 h-5" /> Swiggy Churn Case
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {swiggyCases.map(c => (
              <div key={c.id} className="bg-white p-4 rounded-2xl border border-indigo-100 shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Delivery ID: {c.id}</p>
                <p className="text-sm font-bold text-slate-700 mb-2">z = {c.z}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-black text-indigo-600">{(c.prob * 100).toFixed(1)}%</span>
                  <span className={c.prob > 0.5 ? "text-rose-500 font-bold text-xs uppercase" : "text-emerald-500 font-bold text-xs uppercase"}>
                    {c.prob > 0.5 ? "Churn Risk" : "Safe"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Confusion Matrix (2x2)</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 text-center space-y-2">
              <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">True Positive (TP)</p>
              <p className="text-3xl font-black text-emerald-700">842</p>
              <p className="text-[10px] text-emerald-600 font-medium">Correctly caught churners</p>
            </div>
            <div className="p-6 bg-rose-50 rounded-3xl border border-rose-100 text-center space-y-2">
              <p className="text-xs font-bold text-rose-400 uppercase tracking-widest">False Positive (FP)</p>
              <p className="text-3xl font-black text-rose-700">124</p>
              <p className="text-[10px] text-rose-600 font-medium">Safe users called churners</p>
            </div>
            <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100 text-center space-y-2">
              <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">False Negative (FN)</p>
              <p className="text-3xl font-black text-amber-700">56</p>
              <p className="text-[10px] text-amber-600 font-medium">Missed actual churners</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-center space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">True Negative (TN)</p>
              <p className="text-3xl font-black text-slate-700">2104</p>
              <p className="text-[10px] text-slate-600 font-medium">Correctly identified safe users</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl">
          <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-widest text-xs">
            <Info className="w-4 h-4" /> Business Impact
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Cost of FN (Missed Churn)</span>
              <span className="font-bold text-rose-400">₹3,200</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Cost of FP (Wrong Alarm)</span>
              <span className="font-bold text-amber-400">₹600</span>
            </div>
            <div className="pt-4 border-t border-white/10">
              <p className="text-sm text-slate-300 leading-relaxed">
                Since <span className="text-white font-bold">FN cost is 5x higher</span>, we should lower our threshold to <span className="text-indigo-400 font-bold">0.4</span> to maximize <span className="text-white font-bold">Recall</span> and catch more churners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
