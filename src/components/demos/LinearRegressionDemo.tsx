import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, RefreshCw, Info } from 'lucide-react';

export default function LinearRegressionDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [slope, setSlope] = useState(0.5);
  const [intercept, setIntercept] = useState(20);
  const [mse, setMse] = useState(0);
  const [r2, setR2] = useState(0);

  const points = [
    { x: 10, y: 25 }, { x: 20, y: 35 }, { x: 30, y: 45 },
    { x: 40, y: 55 }, { x: 50, y: 65 }, { x: 60, y: 75 },
    { x: 70, y: 85 }, { x: 80, y: 95 }, { x: 90, y: 105 },
    { x: 15, y: 30 }, { x: 25, y: 40 }, { x: 35, y: 50 },
    { x: 45, y: 60 }, { x: 55, y: 70 }, { x: 65, y: 80 },
    { x: 75, y: 90 }, { x: 85, y: 100 }, { x: 95, y: 110 }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Axes
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 10);
    ctx.lineTo(40, canvas.height - 40);
    ctx.lineTo(canvas.width - 10, canvas.height - 40);
    ctx.stroke();

    // Draw Points
    ctx.fillStyle = '#6366f1';
    points.forEach(p => {
      const cx = 40 + (p.x / 100) * (canvas.width - 50);
      const cy = (canvas.height - 40) - (p.y / 150) * (canvas.height - 50);
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw Regression Line
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    const x1 = 0;
    const y1 = slope * x1 + intercept;
    const x2 = 100;
    const y2 = slope * x2 + intercept;

    const cx1 = 40 + (x1 / 100) * (canvas.width - 50);
    const cy1 = (canvas.height - 40) - (y1 / 150) * (canvas.height - 50);
    const cx2 = 40 + (x2 / 100) * (canvas.width - 50);
    const cy2 = (canvas.height - 40) - (y2 / 150) * (canvas.height - 50);

    ctx.moveTo(cx1, cy1);
    ctx.lineTo(cx2, cy2);
    ctx.stroke();

    // Calculate MSE and R2
    let totalError = 0;
    let ssr = 0;
    let sst = 0;
    const yMean = points.reduce((acc, p) => acc + p.y, 0) / points.length;

    points.forEach(p => {
      const pred = slope * p.x + intercept;
      totalError += Math.pow(p.y - pred, 2);
      ssr += Math.pow(p.y - pred, 2);
      sst += Math.pow(p.y - yMean, 2);
    });

    setMse(totalError / points.length);
    setR2(1 - (ssr / sst));

  }, [slope, intercept]);

  const handleBestFit = () => {
    // Simple OLS
    const n = points.length;
    const sumX = points.reduce((acc, p) => acc + p.x, 0);
    const sumY = points.reduce((acc, p) => acc + p.y, 0);
    const sumXY = points.reduce((acc, p) => acc + p.x * p.y, 0);
    const sumX2 = points.reduce((acc, p) => acc + p.x * p.x, 0);

    const bestSlope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const bestIntercept = (sumY - bestSlope * sumX) / n;

    setSlope(parseFloat(bestSlope.toFixed(2)));
    setIntercept(parseFloat(bestIntercept.toFixed(2)));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 relative">
          <canvas 
            ref={canvasRef} 
            width={600} 
            height={400} 
            className="w-full h-auto bg-white rounded-2xl shadow-sm"
          />
          <div className="absolute top-10 left-16 text-[10px] font-bold text-slate-400 uppercase tracking-widest rotate-[-90deg] origin-left">
            Exam Score (Y)
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Study Hours (X)
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={handleBestFit}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg"
          >
            <Play className="w-4 h-4" /> Find Best Fit
          </button>
          <button 
            onClick={() => { setSlope(0.5); setIntercept(20); }}
            className="flex items-center gap-2 bg-white text-slate-600 px-6 py-3 rounded-xl font-bold border border-slate-200 hover:bg-slate-50 transition-all"
          >
            <RefreshCw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Hyperparameters</h4>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-600">Slope (β1)</span>
                <span className="text-indigo-600">{slope}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="2" 
                step="0.01" 
                value={slope} 
                onChange={(e) => setSlope(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-600">Intercept (β0)</span>
                <span className="text-indigo-600">{intercept}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                step="1" 
                value={intercept} 
                onChange={(e) => setIntercept(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Live Metrics</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">MSE (Loss)</p>
              <p className="text-xl font-bold text-indigo-700">{mse.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">R² Score</p>
              <p className="text-xl font-bold text-emerald-700">{r2.toFixed(3)}</p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0" />
          <p className="text-xs text-amber-800 leading-relaxed font-medium">
            Adjust the sliders to minimize the MSE. A "Best Fit" line minimizes the sum of squared errors and maximizes the R² score.
          </p>
        </div>
      </div>
    </div>
  );
}
