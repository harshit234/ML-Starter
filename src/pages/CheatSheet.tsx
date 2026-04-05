import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Activity, 
  Users, 
  Maximize, 
  GitBranch, 
  Target, 
  Minimize2, 
  Layers,
  FileText,
  Download,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';

const CHEAT_SHEET_DATA = [
  {
    title: 'Linear Regression',
    icon: TrendingUp,
    formula: 'y = β0 + β1x1 + ... + βnxn',
    metrics: 'R², MSE, MAE, RMSE',
    useCase: 'Predicting continuous values (e.g., house prices, exam scores).',
    assumptions: 'Linearity, Independence, Homoscedasticity, Normality.'
  },
  {
    title: 'Logistic Regression',
    icon: Activity,
    formula: 'σ(z) = 1 / (1 + e^-z)',
    metrics: 'Accuracy, Precision, Recall, F1-Score, ROC-AUC',
    useCase: 'Binary classification (e.g., churn, fraud, spam).',
    assumptions: 'Linearity in logit, No multicollinearity.'
  },
  {
    title: 'KNN',
    icon: Users,
    formula: 'Euclidean Distance: √Σ(xi - yi)²',
    metrics: 'Accuracy, Confusion Matrix',
    useCase: 'Classification/Regression based on similarity.',
    assumptions: 'Features must be scaled. Odd K prevents ties.'
  },
  {
    title: 'SVM',
    icon: Maximize,
    formula: 'Maximize Margin: 2 / ||w||',
    metrics: 'Accuracy, Speed (Support Vectors only)',
    useCase: 'High-dimensional classification, small datasets.',
    assumptions: 'C hyperparameter controls trade-off between margin and error.'
  },
  {
    title: 'Decision Tree',
    icon: GitBranch,
    formula: 'Gini = 1 - Σ(pi²)',
    metrics: 'Information Gain, Gini Impurity',
    useCase: 'Interpretable logic, handling non-linear data.',
    assumptions: 'Pruning (max_depth, min_samples) prevents overfitting.'
  },
  {
    title: 'Clustering (K-Means)',
    icon: Target,
    formula: 'Minimize WSS: ΣΣ||xi - μj||²',
    metrics: 'Elbow Method, Silhouette Score',
    useCase: 'Unsupervised grouping, customer segmentation.',
    assumptions: 'K must be pre-defined. Sensitive to outliers.'
  },
  {
    title: 'Clustering (DBSCAN)',
    icon: Target,
    formula: 'Density-based (Epsilon, MinPts)',
    metrics: 'Number of clusters, Noise points (-1)',
    useCase: 'Finding clusters of arbitrary shape, outlier detection.',
    assumptions: 'Handles noise well. Does not require K.'
  },
  {
    title: 'Ensemble (RF/XGB)',
    icon: Layers,
    formula: 'Bagging (RF) vs Boosting (XGB/LGBM)',
    metrics: 'F1-Score, AUC, Feature Importance',
    useCase: 'High-performance tabular data classification.',
    assumptions: 'Combining weak learners to create a strong learner.'
  }
];

export default function CheatSheet() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">ML Cheat Sheet</h2>
          <p className="text-slate-500 mt-2 leading-relaxed">
            A quick reference guide for formulas, metrics, and use cases of popular machine learning algorithms.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg">
          <Download className="w-4 h-4" />
          <span>Download PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CHEAT_SHEET_DATA.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Formula</p>
                  <p className="text-sm font-mono bg-slate-50 p-3 rounded-xl border border-slate-100 text-slate-700">{item.formula}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Metrics</p>
                  <p className="text-sm font-bold text-slate-800">{item.metrics}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Use Case</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.useCase}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Key Assumptions</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.assumptions}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 flex items-start gap-4">
        <div className="p-2 bg-white rounded-lg text-indigo-600 shadow-sm">
          <Info className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-indigo-900 mb-1">Quick Tip</h4>
          <p className="text-indigo-700 text-sm leading-relaxed">
            Always check your data distribution and handle missing values before applying any of these algorithms. No model can fix "garbage" data!
          </p>
        </div>
      </div>
    </motion.div>
  );
}
