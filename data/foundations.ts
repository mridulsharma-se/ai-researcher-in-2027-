export const foundations = [
  {
    id: 'programming',
    title: 'Programming',
    intro:
      'Turn a fresh notebook into a repeatable experiment. Start with ten rows of data and keep the entire pipeline small enough to inspect.',
    lessons: [
      [
        'Python and debugging',
        'Write a function that returns the mean of a list. Test it on [1, 3], a single value and an empty list. Raise ValueError for the empty case. When a test fails, read the last line of the traceback first and inspect the inputs at the failing line.',
      ],
      [
        'NumPy and pandas',
        'Load a table with columns run, step and loss. Remove duplicate run–step pairs, group by run and find the minimum loss. Convert the loss column to a NumPy array. Compare subtracting one global mean with subtracting a mean per run.',
      ],
      [
        'Jupyter, Git and GitHub',
        'Put imports and the random seed in the first cell. Restart the kernel and run every cell in order. Move the working code into train.py, record dependencies and commit the script with Git. Push a small example to GitHub after excluding private data and credentials.',
      ],
      [
        'PyTorch',
        'Make a batch with eight rows and three features. Pass it through Linear(3, 1), square the difference from an 8 × 1 target and average. Clear old gradients, call backward(), then step(). Verify that the weight tensor changed and the target did not broadcast to 8 × 8.',
      ],
    ],
  },
  {
    id: 'mathematics',
    title: 'Mathematics',
    intro:
      'Work through one prediction on paper. The same three operations appear in almost every project in this guide.',
    lessons: [
      [
        'Linear algebra',
        'Multiply the row [2, 1] by the column [3, −1]. The result is 5. Stack four input rows and three such columns to get a 4 × 3 table of scores. Label each axis before writing code.',
      ],
      [
        'Probability and statistics',
        'For a classifier that gets eight of ten examples right, the observed accuracy is 0.8. Draw ten rows with replacement 1,000 times and plot the distribution of accuracies. Notice how wide it is. Record the 2.5th and 97.5th percentiles as a rough bootstrap interval.',
      ],
      [
        'Calculus and gradient descent',
        'Take L(w) = (w − 3)². Its derivative is 2(w − 3). At w = 1 the slope is −4. Subtract 0.1 times that slope to reach 1.4. Check the derivative by measuring the slope between w − 0.001 and w + 0.001.',
      ],
      [
        'Optimization',
        'Repeat ten steps with learning rates 0.1, 0.5 and 1.1. For this quadratic, the error is multiplied by 1 − 2η each step. Explain why one run oscillates and grows. Plot the loss rather than relying on the final weight alone.',
      ],
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine learning',
    intro:
      'Build a baseline you can trust. Use a small two-class dataset such as hand-drawn circles and lines.',
    lessons: [
      [
        'Supervised and unsupervised learning',
        'Predict a known label from the pixels, then hide the labels and cluster the same inputs into two groups by distance. Inspect the images closest to each cluster center. A cluster may capture brightness instead of shape.',
      ],
      [
        'Neural networks and loss',
        'A linear layer mixes features. ReLU replaces negative outputs with zero so the next layer can form a nonlinear boundary. Pass two output logits directly to cross-entropy. Compare confident and uncertain predictions with the same winning class.',
      ],
      [
        'Training and validation',
        'Separate train, validation and test examples before fitting a scaler. Keep drawings by the same person together. Update weights on training examples, choose a model using validation scores and evaluate the test set once after making choices.',
      ],
      [
        'Metrics and regularization',
        'Count true positives, false positives and missed circles. Precision divides hits by predicted circles. Recall divides hits by all real circles. If training loss falls while validation loss rises, try earlier stopping or a smaller model and compare across seeds.',
      ],
    ],
  },
  {
    id: 'research',
    title: 'Research fundamentals',
    intro:
      'Turn an interesting result into a question you can answer with the time and hardware you have.',
    lessons: [
      [
        'Read a paper in passes',
        'Read the abstract and conclusion, then reconstruct one figure from its caption. In the methods section, find the dataset, comparison and metric behind that figure. Mark anything the authors leave unspecified.',
      ],
      [
        'Ask a testable question',
        'Replace “Is Adam better?” with “After 500 updates, does Adam reduce validation loss relative to tuned SGD on these images?” Write a prediction and a result that would change your mind.',
      ],
      [
        'Baselines and ablations',
        'A baseline is a competing method under the same budget. An ablation removes one component, such as a shortcut. Keep the split, initial weights where compatible and stopping rule fixed. Save individual runs as well as averages.',
      ],
      [
        'Reproducibility and ethics',
        'Save the code revision, environment, seeds, dataset version, training budget and raw outputs. Check the license and consent for every dataset. Inspect errors for unequal impact, remove identifying details and describe where the evidence does not generalize.',
      ],
    ],
  },
]
