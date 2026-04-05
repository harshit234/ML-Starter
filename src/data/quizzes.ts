export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctAnswer: number;
  hint: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Linear Regression (8)
  { id: 1, topic: 'Linear Regression', question: 'What does an R² value of 0.85 mean?', options: ['85% of predictions are correct', '85% of variance is explained', 'The slope is 0.85', 'MSE is 0.15'], correctAnswer: 1, hint: 'R² measures the proportion of variance explained.' },
  { id: 2, topic: 'Linear Regression', question: 'Which loss function is most sensitive to outliers?', options: ['MAE', 'MSE', 'Huber Loss', 'Log Loss'], correctAnswer: 1, hint: 'Squaring errors makes large errors much larger.' },
  { id: 3, topic: 'Linear Regression', question: 'What is the "Best Fit" line?', options: ['Line passing through most points', 'Line with minimum sum of squared residuals', 'Line with maximum R²', 'Both B and C'], correctAnswer: 3, hint: 'OLS minimizes squared errors and maximizes R².' },
  { id: 4, topic: 'Linear Regression', question: 'Which is NOT an assumption of Linear Regression?', options: ['Linearity', 'Independence', 'Homoscedasticity', 'Multicollinearity'], correctAnswer: 3, hint: 'Multicollinearity is something we want to AVOID, not an assumption.' },
  { id: 5, topic: 'Linear Regression', question: 'What happens to MSE if we add irrelevant features?', options: ['Decreases', 'Increases', 'Stays same or slightly decreases', 'Becomes zero'], correctAnswer: 2, hint: 'On training data, MSE usually decreases, but it leads to overfitting.' },
  { id: 6, topic: 'Linear Regression', question: 'Formula for RMSE?', options: ['Σ(y-ŷ)²', '√[Σ(y-ŷ)² / n]', 'Σ|y-ŷ| / n', '1 - (SSR/SST)'], correctAnswer: 1, hint: 'Root Mean Squared Error.' },
  { id: 7, topic: 'Linear Regression', question: 'If slope is 2.5, what happens if X increases by 1?', options: ['Y increases by 1', 'Y increases by 2.5', 'Y decreases by 2.5', 'Y stays same'], correctAnswer: 1, hint: 'Slope is ΔY / ΔX.' },
  { id: 8, topic: 'Linear Regression', question: 'Correct pipeline order?', options: ['Scale -> Train -> Impute', 'Impute -> Scale -> Train', 'Train -> Impute -> Scale', 'Scale -> Impute -> Train'], correctAnswer: 1, hint: 'Fill missing values first, then normalize.' },

  // Logistic Regression (8)
  { id: 9, topic: 'Logistic Regression', question: 'Sigmoid output for z=0?', options: ['0', '0.5', '1', '-1'], correctAnswer: 1, hint: '1 / (1 + e^0) = 1/2.' },
  { id: 10, topic: 'Logistic Regression', question: 'If FN cost is 10x FP cost, what should you do?', options: ['Increase threshold', 'Decrease threshold', 'Keep at 0.5', 'Use Linear Regression'], correctAnswer: 1, hint: 'Lowering threshold makes it easier to predict "Yes", reducing FN.' },
  { id: 11, topic: 'Logistic Regression', question: 'What is Recall?', options: ['TP / (TP + FP)', 'TP / (TP + FN)', 'TN / (TN + FP)', 'TP / Total'], correctAnswer: 1, hint: 'Ability to find all positive instances.' },
  { id: 12, topic: 'Logistic Regression', question: 'Which metric is best for imbalanced churn prediction?', options: ['Accuracy', 'F1-Score', 'MSE', 'R²'], correctAnswer: 1, hint: 'F1 balances Precision and Recall.' },
  { id: 13, topic: 'Logistic Regression', question: 'Logistic Regression is actually a:', options: ['Regression model', 'Classification model', 'Clustering model', 'Dimensionality reduction'], correctAnswer: 1, hint: 'It predicts probabilities for classes.' },
  { id: 14, topic: 'Logistic Regression', question: 'What is Log Loss?', options: ['Squared error', 'Cross-entropy loss', 'Absolute error', 'Hinge loss'], correctAnswer: 1, hint: 'Standard loss for Logistic Regression.' },
  { id: 15, topic: 'Logistic Regression', question: 'Sigmoid range?', options: ['[-1, 1]', '[0, 1]', '(-∞, ∞)', '[0, ∞)'], correctAnswer: 1, hint: 'Probabilities are between 0 and 1.' },
  { id: 16, topic: 'Logistic Regression', question: 'What is data leakage?', options: ['Missing values', 'Training on test data', 'Using target in features', 'Both B and C'], correctAnswer: 3, hint: 'Information from outside the training set used to create the model.' },

  // KNN (6)
  { id: 17, topic: 'KNN', question: 'What happens as K increases?', options: ['Bias increases, Variance decreases', 'Bias decreases, Variance increases', 'Both increase', 'Both decrease'], correctAnswer: 0, hint: 'Larger K makes the model simpler (smoother boundaries).' },
  { id: 18, topic: 'KNN', question: 'Why use odd K?', options: ['Faster calculation', 'Prevents ties', 'Better accuracy', 'Required by math'], correctAnswer: 1, hint: 'Prevents 50/50 split in binary classification.' },
  { id: 19, topic: 'KNN', question: 'Is KNN parametric or non-parametric?', options: ['Parametric', 'Non-parametric', 'Semi-parametric', 'None'], correctAnswer: 1, hint: 'It doesn\'t assume a functional form for the data.' },
  { id: 20, topic: 'KNN', question: 'Why scale features in KNN?', options: ['To make it faster', 'Euclidean distance is scale-sensitive', 'To handle missing values', 'It is not needed'], correctAnswer: 1, hint: 'Large scales dominate the distance calculation.' },
  { id: 21, topic: 'KNN', question: 'KNN prediction time complexity?', options: ['O(1)', 'O(log n)', 'O(n * d)', 'O(d)'], correctAnswer: 2, hint: 'Must compare with every training point.' },
  { id: 22, topic: 'KNN', question: 'K=1 leads to:', options: ['Underfitting', 'Overfitting', 'Perfect model', 'High bias'], correctAnswer: 1, hint: 'Captures every noise point in training.' },

  // SVM (5)
  { id: 23, topic: 'SVM', question: 'What are Support Vectors?', options: ['All data points', 'Points closest to the hyperplane', 'Points furthest from hyperplane', 'Outliers'], correctAnswer: 1, hint: 'These points define the margin.' },
  { id: 24, topic: 'SVM', question: 'Effect of large C?', options: ['Wider margin', 'Narrower margin (Hard margin)', 'More misclassifications', 'Underfitting'], correctAnswer: 1, hint: 'Large C penalizes errors heavily.' },
  { id: 25, topic: 'SVM', question: 'Which kernel is used for non-linear data?', options: ['Linear', 'RBF', 'Polynomial', 'Both B and C'], correctAnswer: 3, hint: 'Radial Basis Function and Poly handle non-linearity.' },
  { id: 26, topic: 'SVM', question: 'SVM is faster than KNN at prediction because:', options: ['It uses all points', 'It only uses support vectors', 'It is simpler', 'It is linear'], correctAnswer: 1, hint: 'Prediction only depends on a subset of points.' },
  { id: 27, topic: 'SVM', question: 'What is the "Kernel Trick"?', options: ['A way to clean data', 'Mapping to higher dimensions without computing them', 'A way to reduce features', 'A sorting algorithm'], correctAnswer: 1, hint: 'Efficiently handles high-dimensional mapping.' },

  // Decision Tree (5)
  { id: 28, topic: 'Decision Tree', question: 'Gini Impurity of a pure node?', options: ['0', '0.5', '1', '-1'], correctAnswer: 0, hint: 'Pure means no impurity.' },
  { id: 29, topic: 'Decision Tree', question: 'Max Gini for binary class?', options: ['0', '0.25', '0.5', '1'], correctAnswer: 2, hint: '1 - (0.5² + 0.5²) = 0.5.' },
  { id: 30, topic: 'Decision Tree', question: 'How to fix overfitting in Trees?', options: ['Increase depth', 'Pruning', 'Decrease min_samples_split', 'Use more features'], correctAnswer: 1, hint: 'Cutting back branches reduces complexity.' },
  { id: 31, topic: 'Decision Tree', question: 'Entropy vs Gini?', options: ['Gini is faster', 'Entropy is more precise', 'They are same', 'Gini is for regression only'], correctAnswer: 0, hint: 'Gini doesn\'t use logarithms.' },
  { id: 32, topic: 'Decision Tree', question: 'Root node is chosen based on:', options: ['Highest Information Gain', 'Lowest Gini', 'Randomly', 'First feature in list'], correctAnswer: 0, hint: 'We want the split that reduces impurity the most.' },

  // Clustering (6)
  { id: 33, topic: 'Clustering', question: 'K-Means is sensitive to:', options: ['Outliers', 'Initial centroids', 'Scale', 'All of the above'], correctAnswer: 3, hint: 'It uses distances and averages.' },
  { id: 34, topic: 'Clustering', question: 'How to find optimal K in K-Means?', options: ['Elbow Method', 'Silhouette Score', 'P-value', 'Both A and B'], correctAnswer: 3, hint: 'WSS and cluster separation metrics.' },
  { id: 35, topic: 'Clustering', question: 'DBSCAN label -1 means:', options: ['Cluster 1', 'Noise', 'Core point', 'Border point'], correctAnswer: 1, hint: 'Density-based outlier detection.' },
  { id: 36, topic: 'Clustering', question: 'DBSCAN parameters?', options: ['K', 'Epsilon & MinPts', 'Depth', 'C'], correctAnswer: 1, hint: 'Radius and minimum density.' },
  { id: 37, topic: 'Clustering', question: 'K-Means is what type of learning?', options: ['Supervised', 'Unsupervised', 'Reinforcement', 'Semi-supervised'], correctAnswer: 1, hint: 'No labels are used.' },
  { id: 38, topic: 'Clustering', question: 'Silhouette score range?', options: ['[0, 1]', '[-1, 1]', '[0, ∞)', '(-∞, ∞)'], correctAnswer: 1, hint: 'Higher is better, negative means wrong cluster.' },

  // Ensemble (6)
  { id: 39, topic: 'Ensemble', question: 'Random Forest uses:', options: ['Bagging', 'Boosting', 'Stacking', 'Clustering'], correctAnswer: 0, hint: 'Bootstrap Aggregating.' },
  { id: 40, topic: 'Ensemble', question: 'XGBoost uses:', options: ['Bagging', 'Gradient Boosting', 'Linear Regression', 'PCA'], correctAnswer: 1, hint: 'Extreme Gradient Boosting.' },
  { id: 41, topic: 'Ensemble', question: 'Which is generally fastest?', options: ['Random Forest', 'XGBoost', 'LightGBM', 'Decision Tree'], correctAnswer: 2, hint: 'Optimized for speed and memory.' },
  { id: 42, topic: 'Ensemble', question: 'Feature Importance means:', options: ['Causation', 'Predictive power', 'Correlation', 'Nothing'], correctAnswer: 1, hint: 'How much a feature contributes to the model.' },
  { id: 43, topic: 'Ensemble', question: 'Bagging reduces:', options: ['Bias', 'Variance', 'Both', 'None'], correctAnswer: 1, hint: 'Averaging independent models reduces noise.' },
  { id: 44, topic: 'Ensemble', question: 'Boosting reduces:', options: ['Bias', 'Variance', 'Both', 'None'], correctAnswer: 0, hint: 'Sequential models focus on errors.' },

  // Mixed (4)
  { id: 45, topic: 'Mixed', question: 'What is PCA used for?', options: ['Classification', 'Dimensionality Reduction', 'Clustering', 'Regression'], correctAnswer: 1, hint: 'Principal Component Analysis.' },
  { id: 46, topic: 'Mixed', question: 'Curse of Dimensionality affects:', options: ['KNN', 'Linear Regression', 'Decision Trees', 'All'], correctAnswer: 0, hint: 'Distances become meaningless in high dimensions.' },
  { id: 47, topic: 'Mixed', question: 'Overfitting means:', options: ['High Bias', 'High Variance', 'Low Variance', 'Good Generalization'], correctAnswer: 1, hint: 'Model is too complex for the data.' },
  { id: 48, topic: 'Mixed', question: 'Underfitting means:', options: ['High Bias', 'High Variance', 'Low Bias', 'Complex model'], correctAnswer: 0, hint: 'Model is too simple.' },
];
