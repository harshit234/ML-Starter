import { useState } from 'react';
import { motion } from 'motion/react';
import { Target, Info, Target as TargetIcon } from 'lucide-react';

export default function ClusteringDemo() {
  const [k, setK] = useState(3);
  
  // Simulation of Silhouette Score
  const silhouette = k === 4 ? 0.61 : k === 3 ? 0.55 : 0.42;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="space-y-10">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">K-Means Explorer</h4>
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-10">
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-24 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-indigo-200">
                {k}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Clusters (K)</p>
                <p className="text-lg font-bold text-slate-800">{k === 4 ? 'Optimal K!' : 'Sub-optimal K'}</p>
              </div>
            </div>

            <div className="w-full space-y-4">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-600">Adjust K</span>
                <span className="text-indigo-600">{k}</span>
              </div>
              <input 
                type="range" 
                min="2" 
                max="8" 
                step="1" 
                value={k} 
                onChange={(e) => setK(parseInt(e.target.value, 10))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>K=2</span>
                <span>K=8</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 space-y-6">
          <div className="flex items-center gap-2 text-indigo-900 font-bold">
            <TargetIcon className="w-5 h-5" /> Silhouette Score
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-slate-400">Cluster Separation</span>
                <span className="text-emerald-600">{silhouette.toFixed(2)}</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${silhouette * 100}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>
            <p className="text-xs text-indigo-700 leading-relaxed font-medium">
              A higher Silhouette score means clusters are well-separated and dense.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Flipkart Segmentation Case</h4>
          <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs">
              <Target className="w-4 h-4" /> Customer Segmentation
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Elbow Method K</span>
                <span className="font-bold text-slate-800">K=3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Silhouette Score K</span>
                <span className="font-bold text-emerald-600">K=4</span>
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <p className="text-sm font-bold text-emerald-700">Final Choice: K=4</p>
                <p className="text-xs text-emerald-600 mt-1">4 distinct customer segments found.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl">
          <h4 className="font-bold text-indigo-400 uppercase tracking-widest text-xs">DBSCAN Noise Label</h4>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-white">
              <Info className="w-6 h-6" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              In DBSCAN, any point with label <span className="text-rose-400 font-bold">-1</span> is considered <span className="text-rose-400 font-bold">Noise</span>. This is great for outlier detection!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
