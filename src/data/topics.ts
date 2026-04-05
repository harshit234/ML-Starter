export interface Topic {
  id: string;
  title: string;
  icon: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  progress: number;
  description: string;
}

export interface CaseStudy {
  id: number;
  company: string;
  emoji: string;
  problem: string;
  costStructure: string;
  keyInsight: string;
  algorithm: string;
}

export const TOPICS: Topic[] = [
  { id: 'linear-regression', title: 'Linear Regression', icon: 'TrendingUp', difficulty: 'Beginner', progress: 0, description: 'Predicting continuous values using lines.' },
  { id: 'logistic-regression', title: 'Logistic Regression', icon: 'Activity', difficulty: 'Beginner', progress: 0, description: 'Classification using the Sigmoid function.' },
  { id: 'knn', title: 'K-Nearest Neighbors', icon: 'Users', difficulty: 'Beginner', progress: 0, description: 'Classifying based on similarity.' },
  { id: 'svm', title: 'Support Vector Machines', icon: 'Maximize', difficulty: 'Intermediate', progress: 0, description: 'Finding the optimal hyperplane.' },
  { id: 'decision-tree', title: 'Decision Trees', icon: 'GitBranch', difficulty: 'Beginner', progress: 0, description: 'Tree-based logic and Gini impurity.' },
  { id: 'clustering', title: 'K-Means & DBSCAN', icon: 'Target', difficulty: 'Intermediate', progress: 0, description: 'Unsupervised grouping of data.' },
  { id: 'pca', title: 'PCA', icon: 'Minimize2', difficulty: 'Intermediate', progress: 0, description: 'Dimensionality reduction.' },
  { id: 'ensemble', title: 'Ensemble Methods', icon: 'Layers', difficulty: 'Advanced', progress: 0, description: 'Combining models for better results.' },
];

export const CASE_STUDIES: CaseStudy[] = [
  { id: 1, company: 'Swiggy', emoji: '🛵', problem: 'Churn Prediction', costStructure: 'FN=₹3200, FP=₹600', keyInsight: 'Lower threshold to 0.4 to maximize Recall.', algorithm: 'Logistic Regression' },
  { id: 2, company: 'Urban Company', emoji: '🧹', problem: 'Retention', costStructure: 'FN=₹4000, FP=₹500', keyInsight: 'ROC-AUC is better than accuracy for imbalanced data.', algorithm: 'Logistic Regression' },
  { id: 3, company: 'Practo', emoji: '🏥', problem: 'Cardiac Risk', costStructure: '<30ms latency required', keyInsight: 'SVM beats KNN in prediction speed.', algorithm: 'SVM' },
  { id: 4, company: 'Flipkart', emoji: '🛒', problem: 'Customer Segmentation', costStructure: '4 segments found', keyInsight: 'K=4 chosen via Silhouette score.', algorithm: 'K-Means' },
  { id: 5, company: 'Razorpay', emoji: '💳', problem: 'Fraud Detection', costStructure: '6% fraud rate', keyInsight: 'LightGBM handles imbalance and speed.', algorithm: 'LightGBM' },
  { id: 6, company: 'Shadowfax', emoji: '📦', problem: 'Loss from Scratch', costStructure: 'Manual BCE loss', keyInsight: 'Taylor series for e^x implementation.', algorithm: 'Logistic Regression' },
  { id: 7, company: 'Shadowfax', emoji: '📦', problem: 'Gini from Scratch', costStructure: '10 records split', keyInsight: 'Best split point at 10.', algorithm: 'Decision Tree' },
  { id: 8, company: 'Salesforce', emoji: '☁️', problem: 'Pipeline Debugging', costStructure: '4 major bugs fixed', keyInsight: 'Data leakage was the primary issue.', algorithm: 'Logistic Regression' },
];
