export interface Flashcard {
  id: number;
  front: string;
  back: string;
}

export const FLASHCARDS: Flashcard[] = [
  { id: 1, front: 'Linear Regression Formula', back: 'y = β0 + β1x1 + ... + βnxn' },
  { id: 2, front: 'MSE Formula', back: 'MSE = (1/n)Σ(actual - predicted)²' },
  { id: 3, front: 'Sigmoid Formula', back: 'σ(z) = 1 / (1 + e^-z)' },
  { id: 4, front: 'False Negative Meaning', back: 'Predicting "No" when the actual value is "Yes". (Missed opportunity)' },
  { id: 5, front: 'Precision Formula', back: 'TP / (TP + FP)' },
  { id: 6, front: 'Recall Formula', back: 'TP / (TP + FN)' },
  { id: 7, front: 'KNN K=1 Problem', back: 'High Variance / Overfitting. Sensitive to noise.' },
  { id: 8, front: 'Gini Impurity Formula', back: 'Gini = 1 - Σ(pi²)' },
  { id: 9, front: 'Data Leakage', back: 'Using information from the future or target variable in training features.' },
  { id: 10, front: 'DBSCAN label = -1', back: 'Indicates the point is "Noise" or an "Outlier".' },
  { id: 11, front: 'LightGBM vs XGBoost Speed', back: 'LightGBM is generally faster due to leaf-wise growth.' },
  { id: 12, front: 'Imbalanced Accuracy Problem', back: 'Accuracy can be misleading (e.g., 99% accuracy on 1% fraud).' },
  { id: 13, front: 'SVM C Hyperparameter', back: 'Small C = Wide margin (Underfit), Large C = Narrow margin (Overfit risk).' },
  { id: 14, front: 'R² Meaning', back: 'Coefficient of Determination. Proportion of variance explained by the model.' },
  { id: 15, front: 'Weighted Gini Formula', back: 'Σ (Weight_i * Gini_i) where Weight_i = n_i / n_total' },
];
