import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  PlayCircle, 
  Code2, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight, 
  Trophy,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  ArrowRight
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { cn } from '../lib/utils';

// Demos
import LinearRegressionDemo from '../components/demos/LinearRegressionDemo';
import LogisticRegressionDemo from '../components/demos/LogisticRegressionDemo';
import KNNDemo from '../components/demos/KNNDemo';
import SVMDemo from '../components/demos/SVMDemo';
import DecisionTreeDemo from '../components/demos/DecisionTreeDemo';
import ClusteringDemo from '../components/demos/ClusteringDemo';
import PCADemo from '../components/demos/PCADemo';
import EnsembleDemo from '../components/demos/EnsembleDemo';

const DEMO_MAP: any = {
  'linear-regression': LinearRegressionDemo,
  'logistic-regression': LogisticRegressionDemo,
  'knn': KNNDemo,
  'svm': SVMDemo,
  'decision-tree': DecisionTreeDemo,
  'clustering': ClusteringDemo,
  'pca': PCADemo,
  'ensemble': EnsembleDemo
};

export default function Lesson({ addXp, updateProgress }: { addXp: (amount: number) => void; updateProgress: (id: string, val: number) => void }) {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'concept' | 'demo' | 'code' | 'quiz'>('concept');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [showQuizResult, setShowQuizResult] = useState(false);

  const topic = TOPICS.find(t => t.id === topicId);
  if (!topic) return <div>Topic not found</div>;

  const DemoComponent = DEMO_MAP[topicId || ''];

  const handleTabChange = (tab: any) => {
    setActiveTab(tab);
    addXp(5);
  };

  useEffect(() => {
    addXp(10);
    updateProgress(topicId!, 25);
  }, [topicId]);

  const tabs = [
    { id: 'concept', label: 'Concept', icon: BookOpen },
    { id: 'demo', label: 'Interactive Demo', icon: PlayCircle },
    { id: 'code', label: 'Code & Bugs', icon: Code2 },
    { id: 'quiz', label: 'Mini Quiz', icon: HelpCircle },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div className="flex items-center justify-between">
        <Link to="/topics" className="flex items-center gap-2 text-slate-500 font-bold text-sm hover:text-indigo-600 transition-colors group">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-all" /> Back to Topics
        </Link>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-bold text-xs border border-indigo-100">
            <Trophy className="w-4 h-4" />
            <span>+10 XP Earned</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-4xl font-bold text-slate-800 tracking-tight">{topic.title}</h2>
        <p className="text-slate-500 text-lg">{topic.description}</p>
      </div>

      <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all",
              activeTab === tab.id 
                ? "bg-white text-indigo-600 shadow-sm" 
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-h-[600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-10"
          >
            {activeTab === 'concept' && <ConceptTab topicId={topicId!} />}
            {activeTab === 'demo' && DemoComponent && <DemoComponent />}
            {activeTab === 'code' && <CodeTab topicId={topicId!} />}
            {activeTab === 'quiz' && <MiniQuizTab topicId={topicId!} addXp={addXp} updateProgress={updateProgress} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function ConceptTab({ topicId }: { topicId: string }) {
  // This would ideally be in data.ts, but for brevity I'll put some here
  const content: any = {
    'linear-regression': {
      explanation: "Linear Regression is the simplest form of predictive modeling. It assumes a linear relationship between the input variables (X) and the single output variable (Y).",
      analogy: "Think of it like predicting your electricity bill based on the number of units consumed. More units = higher bill, following a straight line.",
      formula: "y = β0 + β1x1 + ... + βnxn",
      bullets: ["β0 is the intercept (starting point)", "β1 is the slope (rate of change)", "MSE is the loss function we minimize"]
    },
    'logistic-regression': {
      explanation: "Despite its name, Logistic Regression is used for classification. It uses the Sigmoid function to map any real-valued number into a value between 0 and 1.",
      analogy: "Think of it like a dimmer switch that only has two main settings: ON or OFF. The switch calculates the probability of being ON.",
      formula: "σ(z) = 1 / (1 + e^-z)",
      bullets: ["Output is a probability (0 to 1)", "Threshold (usually 0.5) decides the class", "Used for Binary Classification"]
    },
    'knn': {
      explanation: "KNN works on the principle of 'birds of a feather flock together'. It classifies a data point based on how its neighbors are classified.",
      analogy: "If you want to know if a fruit is an apple or an orange, look at the 5 closest fruits. If 4 are apples, it's probably an apple.",
      formula: "Euclidean Distance: √Σ(xi - yi)²",
      bullets: ["K is the number of neighbors", "Small K = Overfitting (High Variance)", "Large K = Underfitting (High Bias)"]
    },
    'svm': {
      explanation: "SVM finds the 'best' boundary (hyperplane) that separates different classes with the maximum possible margin.",
      analogy: "Imagine two groups of people in a field. SVM is like building the widest possible road between them so they don't mix.",
      formula: "Maximize Margin: 2 / ||w||",
      bullets: ["Support Vectors are the points closest to the boundary", "C parameter controls the trade-off", "Kernels handle non-linear data"]
    },
    'decision-tree': {
      explanation: "A Decision Tree is a flowchart-like structure where each internal node represents a 'test' on an attribute.",
      analogy: "Like a game of 20 Questions. 'Is it an animal?' -> 'Yes' -> 'Does it fly?' -> 'No'...",
      formula: "Gini = 1 - Σ(pi²)",
      bullets: ["Gini Impurity measures node 'purity'", "Pure node (Gini=0) is the goal", "Pruning prevents the tree from growing too deep"]
    },
    'clustering': {
      explanation: "Clustering is unsupervised learning. It groups similar data points together without knowing their labels beforehand.",
      analogy: "Sorting a messy pile of laundry into piles of shirts, pants, and socks without being told which is which.",
      formula: "K-Means: Minimize Within-Cluster Sum of Squares (WCSS)",
      bullets: ["K-Means uses centroids", "DBSCAN uses density (handles noise)", "Elbow method helps find optimal K"]
    },
    'pca': {
      explanation: "PCA reduces the number of variables in a dataset while preserving as much information as possible.",
      analogy: "Like taking a 3D shadow of a complex object. You lose some depth but keep the main shape.",
      formula: "Eigenvectors and Eigenvalues",
      bullets: ["Reduces dimensionality", "Speeds up training", "Helps in visualization"]
    },
    'ensemble': {
      explanation: "Ensemble methods combine multiple models to improve overall performance and robustness.",
      analogy: "Asking 10 different experts for their opinion and taking the majority vote instead of trusting just one.",
      formula: "Bagging (Parallel) vs Boosting (Sequential)",
      bullets: ["Random Forest uses Bagging", "XGBoost/LightGBM use Boosting", "Reduces both Bias and Variance"]
    }
  };

  const data = content[topicId] || content['linear-regression'];

  return (
    <div className="space-y-10 max-w-3xl">
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-slate-800">The Core Concept</h3>
        <p className="text-slate-600 text-lg leading-relaxed">{data.explanation}</p>
      </div>

      <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 flex items-start gap-6">
        <div className="p-3 bg-white rounded-2xl text-indigo-600 shadow-sm">
          <Info className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-lg font-bold text-indigo-900 mb-2">Real-World Analogy</h4>
          <p className="text-indigo-700 leading-relaxed italic">"{data.analogy}"</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Mathematical Formula</h4>
          <div className="bg-slate-900 text-white p-6 rounded-2xl font-mono text-lg shadow-lg">
            {data.formula}
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Key Takeaways</h4>
          <ul className="space-y-3">
            {data.bullets.map((bullet: string, i: number) => (
              <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function CodeTab({ topicId }: { topicId: string }) {
  const codeContent: any = {
    'linear-regression': {
      wrong: `from sklearn.linear_model import LinearRegression\n\n# WRONG: Not splitting data\nmodel = LinearRegression()\nmodel.fit(X, y)\nprint(model.score(X, y)) # Overoptimistic!`,
      correct: `from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\n\n# CORRECT: Split data first\nX_train, X_test, y_train, y_test = train_test_split(X, y)\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\nprint(model.score(X_test, y_test)) # Real performance`,
      bug: "Data Leakage: Evaluating on the same data used for training leads to overoptimistic results."
    },
    'logistic-regression': {
      wrong: `from sklearn.linear_model import LogisticRegression\n\n# WRONG: Using predict for probabilities\nmodel = LogisticRegression()\nmodel.fit(X, y)\npreds = model.predict(X_test) # Only gives 0 or 1`,
      correct: `from sklearn.linear_model import LogisticRegression\n\n# CORRECT: Use predict_proba for soft labels\nmodel = LogisticRegression()\nmodel.fit(X, y)\nprobs = model.predict_proba(X_test)[:, 1]\npreds = (probs > 0.4).astype(int) # Custom threshold`,
      bug: "Threshold Indexing: Default threshold is 0.5. In business cases like churn, you often need to lower it to 0.4."
    },
    'knn': {
      wrong: `from sklearn.neighbors import KNeighborsClassifier\n\n# WRONG: No feature scaling\nknn = KNeighborsClassifier(n_neighbors=5)\nknn.fit(X_train, y_train)`,
      correct: `from sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# CORRECT: Always scale features for distance-based models\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))\nmodel.fit(X_train, y_train)`,
      bug: "Scale Sensitivity: Features with larger ranges (e.g., Salary) will dominate the distance calculation over smaller ones (e.g., Age)."
    },
    'svm': {
      wrong: `from sklearn.svm import SVC\n\n# WRONG: Small C for complex data\nmodel = SVC(C=0.001, kernel='linear')\nmodel.fit(X, y)`,
      correct: `from sklearn.svm import SVC\n\n# CORRECT: Use RBF kernel and tune C\nmodel = SVC(C=100, kernel='rbf')\nmodel.fit(X, y)`,
      bug: "Underfitting: A very small C creates a wide margin but ignores many errors, leading to high bias."
    },
    'decision-tree': {
      wrong: `from sklearn.tree import DecisionTreeClassifier\n\n# WRONG: No depth limit\nmodel = DecisionTreeClassifier()\nmodel.fit(X, y) # Will grow until pure`,
      correct: `from sklearn.tree import DecisionTreeClassifier\n\n# CORRECT: Limit depth to prevent overfitting\nmodel = DecisionTreeClassifier(max_depth=5, min_samples_split=10)\nmodel.fit(X, y)`,
      bug: "Overfitting: Trees are greedy. Without constraints, they will memorize the training data perfectly (High Variance)."
    }
  };

  const data = codeContent[topicId] || codeContent['linear-regression'];

  return (
    <div className="space-y-10">
      <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100 flex items-start gap-4">
        <div className="p-2 bg-white rounded-lg text-rose-600 shadow-sm">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-rose-900 mb-1">Common Bug: {data.bug.split(':')[0]}</h4>
          <p className="text-rose-700 text-sm leading-relaxed">{data.bug.split(':')[1]}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-widest">
            <XCircle className="w-4 h-4" /> The Wrong Way
          </div>
          <pre className="bg-slate-900 text-slate-300 p-6 rounded-3xl font-mono text-sm overflow-x-auto border-4 border-rose-500/20 shadow-xl">
            <code>{data.wrong}</code>
          </pre>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest">
            <CheckCircle2 className="w-4 h-4" /> The Correct Way
          </div>
          <pre className="bg-slate-900 text-slate-100 p-6 rounded-3xl font-mono text-sm overflow-x-auto border-4 border-emerald-500/20 shadow-xl">
            <code>{data.correct}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

function MiniQuizTab({ topicId, addXp, updateProgress }: { topicId: string; addXp: (a: number) => void; updateProgress: (id: string, val: number) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Filter 4 questions for this topic
  const questions = [
    {
      topic: 'linear-regression',
      q: [
        { question: "What does R² = 1 mean?", options: ["Perfect fit", "Worst fit", "Zero error", "Both A and C"], correct: 3 },
        { question: "Which loss minimizes absolute errors?", options: ["MSE", "MAE", "RMSE", "Log Loss"], correct: 1 },
        { question: "Linear regression assumes error terms are:", options: ["Dependent", "Independent", "Correlated", "Non-normal"], correct: 1 },
        { question: "If slope is negative, X and Y have:", options: ["Positive correlation", "Negative correlation", "No correlation", "Zero variance"], correct: 1 }
      ]
    },
    {
      topic: 'logistic-regression',
      q: [
        { question: "Sigmoid maps input to:", options: ["[-1, 1]", "[0, 1]", "(-inf, inf)", "[0, inf)"], correct: 1 },
        { question: "Logistic regression is for:", options: ["Regression", "Classification", "Clustering", "PCA"], correct: 1 },
        { question: "Cost of FN > FP means:", options: ["Lower threshold", "Higher threshold", "Keep 0.5", "Use Accuracy"], correct: 0 },
        { question: "Confusion matrix 2x2 has:", options: ["TP, FP, FN, TN", "R2, MSE", "K, Epsilon", "Gini, Entropy"], correct: 0 }
      ]
    }
  ];

  const topicQuestions = questions.find(q => q.topic === topicId)?.q || questions[0].q;

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === topicQuestions[currentIndex].correct) {
      setScore(prev => prev + 1);
      addXp(20);
    }

    setTimeout(() => {
      if (currentIndex < topicQuestions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
      } else {
        setIsFinished(true);
        updateProgress(topicId, 100);
      }
    }, 1500);
  };

  if (isFinished) {
    return (
      <div className="text-center py-10 space-y-6">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <Trophy className="w-12 h-12" />
        </div>
        <h3 className="text-3xl font-bold text-slate-800">Topic Mastered!</h3>
        <p className="text-slate-500">You scored {score} out of {topicQuestions.length}. Topic progress updated to 100%.</p>
        <Link to="/topics" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">
          Next Topic <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Question {currentIndex + 1} of 4</p>
        <h3 className="text-2xl font-bold text-slate-800">{topicQuestions[currentIndex].question}</h3>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {topicQuestions[currentIndex].options.map((option, i) => {
          const isSelected = selectedOption === i;
          const isCorrect = i === topicQuestions[currentIndex].correct;
          const isWrong = isSelected && !isCorrect;

          return (
            <button
              key={i}
              onClick={() => handleOptionClick(i)}
              disabled={selectedOption !== null}
              className={cn(
                "w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center justify-between",
                selectedOption === null 
                  ? "border-slate-100 hover:border-indigo-600 hover:bg-indigo-50" 
                  : isCorrect 
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700" 
                    : isWrong 
                      ? "border-rose-500 bg-rose-50 text-rose-700" 
                      : "border-slate-100 opacity-50"
              )}
            >
              <span className="font-bold">{option}</span>
              {selectedOption !== null && (
                isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : 
                isWrong ? <XCircle className="w-5 h-5 text-rose-500" /> : null
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
