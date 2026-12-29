export const projects = [
  {
    title: 'Neural networks & optimization',
    short: 'Optimization',
    project: 'Build Adam from scratch',
    topic: 'Optimizers',
    overview:
      'Train the same digit classifier with two optimizers. Watch how the history of a gradient changes the size and direction of the next update.',
    needs: 'Python, derivatives, PyTorch tensors',
    goal: 'Compute a bias-corrected update by hand and design a fair speed comparison.',
    question:
      'Can a separate step size for each weight help when some gradients are much noisier than others?',
    why: 'A fixed step can be too aggressive for one parameter and too small for another. Adam turns past gradients into a local scale estimate.',
    method:
      'Keep two moving averages per weight. The first tracks the gradient, the second its square. Both start at zero, so divide by one minus the corresponding decay raised to the step count. Divide the corrected first moment by the square root of the corrected second moment plus a small constant. With a first gradient of 2 and negligible epsilon, the first step has magnitude close to the learning rate.',
    math: 'm ← β₁m + (1−β₁)g   ·   v ← β₂v + (1−β₂)g²\nw ← w − η m̂ / (√v̂ + ε)',
    flow: ['Batch', 'Loss', 'Gradient', 'Moments', 'Update'],
    compute: 'CPU · 5,000 MNIST images',
    steps: [
      'Reserve 1,000 training images for validation. Flatten the remaining 4,000 into vectors of length 784. Use a 64-unit ReLU layer and ten logits.',
      'Implement zero-initialized moments, a step counter starting at one, β₁ = 0.9, β₂ = 0.999 and ε = 10⁻⁸. Update weights outside gradient tracking.',
      'Check five steps against torch.optim.Adam on identical gradients. Then compare SGD and Adam from matching weights with the same shuffled batches.',
      'Allow three learning rates per optimizer. Select on validation loss, repeat with three paired seeds and plot loss against both updates and seconds.',
    ],
    deliver:
      'Submit the optimizer, a numerical agreement test and paired learning curves with a table of settings.',
    metric:
      'Report validation cross-entropy after 500 steps and time to a fixed loss threshold. Label runs that never reached it.',
    limit:
      'On this small network, Python overhead can dominate runtime. Faster loss reduction need not imply higher test accuracy.',
    extend: 'Replace SGD with momentum SGD. Does the gap shrink when both methods remember direction?',
    check: 'Match five updates against PyTorch',
  },
  {
    title: 'Computer vision fundamentals',
    short: 'Computer vision',
    project: 'Train a small image classifier',
    topic: 'Vision',
    overview:
      'Follow an image through convolution, activation and pooling. Find out which image classes a compact network confuses.',
    needs: 'Training loops, image tensors, cross-entropy',
    goal: 'Calculate feature map dimensions and diagnose errors in a confusion matrix.',
    question:
      'What does a shared local filter buy us over a fully connected layer on small color images?',
    why: 'A filter can detect an edge in many places. Sharing its weights lets a model reuse evidence across the image.',
    method:
      'AlexNet combined learned convolutional features, ReLU units, pooling, data augmentation and dropout. In this smaller experiment, a 3 × 3 filter slides over all three input channels. ReLU clips the negative responses. A 2 × 2 max pool retains the strongest activation in each window and halves both spatial axes.',
    math: 'Output width = floor((W + 2P − K) / S) + 1\n32 × 32 → 16 × 16 → 8 × 8 after two pools',
    flow: ['RGB', 'Conv + ReLU', 'Pool', 'Conv + pool', 'Logits'],
    compute: 'CPU · 5,000 CIFAR-10 images',
    steps: [
      'Take 500 training images per class, reserve 100 per class for validation and normalize using the training split only.',
      'Train a flattened linear classifier first. For the CNN, use two padded 3 × 3 convolutions with 16 and 32 channels. Follow each with ReLU and max pooling.',
      'Flatten the 32 × 8 × 8 map into a ten-class head. Overfit 32 examples as a debugging check before training on all remaining images.',
      'Compare both models after ten epochs. Inspect the most confident mistakes and make a labeled image sheet.',
    ],
    deliver:
      'Include a shape trace, a normalized confusion matrix and a grid of misclassified examples.',
    metric:
      'Compare top-1 accuracy, recall per class and trainable parameters. Normalize each confusion matrix row by its true class count.',
    limit:
      'CIFAR-10 has lower resolution and fewer categories than ImageNet. This tests a design idea at a different scale.',
    extend: 'Add horizontal flips to the training split alone. Compare errors for animals and vehicles.',
    check: 'Check every feature map shape',
  },
  {
    title: 'Residual networks',
    short: 'Residual networks',
    project: 'Test a shortcut connection',
    topic: 'Vision',
    overview:
      'Build two equally deep classifiers. Give one a direct route around every pair of convolutions and inspect how training changes.',
    needs: 'Convolution, backpropagation, normalization',
    goal: 'Implement an identity shortcut and separate optimization difficulty from overfitting.',
    question: 'Why can adding layers make even the training error worse?',
    why: 'Learning a small correction can be easier than reconstructing a useful signal through many transformations.',
    method:
      'In a residual block, two convolutions compute a correction F(x). Add the input before the final activation. For equal shapes the shortcut has no learned parameters. Its derivative contributes an identity term at the addition, so a gradient can pass around the residual branch. At a change in resolution use a strided 1 × 1 projection.',
    math: 'y = x + F(x)   ·   ∂y/∂x = I + ∂F/∂x\nWhen shapes differ, y = P(x) + F(x)',
    flow: ['Input x', 'Conv', 'ReLU', 'Conv', 'Add x'],
    compute: 'CPU · four narrow blocks on 2,000 images',
    steps: [
      'Reuse February’s split with a 16-channel input convolution. Keep the resolution fixed for this first test.',
      'Write a block with two padded convolutions and normalization. Set its residual branch to zero and test that the sum before activation equals x.',
      'Stack four blocks, global average pooling and a linear head. Run a matched control with the additions disabled.',
      'Log the first layer’s gradient norm, training loss and validation accuracy each epoch. Repeat the pair at two depths.',
    ],
    deliver:
      'Show a block diagram, a shape test and one figure comparing both depths and shortcut settings.',
    metric:
      'Compare final training error and first-layer gradient norms at matched steps. Use validation error to check generalization.',
    limit:
      'A shallow network may train well either way. Batch normalization and initialization affect the comparison.',
    extend: 'Try zero-initializing the last normalization scale so the block starts near an identity.',
    check: 'Verify the zero-branch identity',
  },
  {
    title: 'Word embeddings',
    short: 'Word embeddings',
    project: 'Map a miniature vocabulary',
    topic: 'Language',
    overview:
      'Use the words around a token as supervision. Examine the neighbors learned from a small collection of text.',
    needs: 'Tokenization, dot products, softmax',
    goal: 'Construct skip-gram pairs and distinguish distributional similarity from synonymy.',
    question: 'Can a model organize words by use without a dictionary or labeled examples?',
    why: 'Continuous vectors let related contexts share statistical strength. A similar vector can indicate an opposite that appears in the same setting.',
    method:
      'Skip-gram predicts context words from a center word. In “red birds fly”, a radius of one gives birds two targets. Look up the center vector, score it against all output vectors and train with cross-entropy. The original work explores efficient architectures. Here the vocabulary is small enough for a full softmax.',
    math: 'p(c | w) = exp(u_c · v_w) / Σⱼ exp(u_j · v_w)\ncos(a,b) = (a · b) / (‖a‖ ‖b‖)',
    flow: ['Sentence', 'Pairs', 'Lookup', 'Scores', 'Context'],
    compute: 'CPU · 2,000 words in the vocabulary',
    steps: [
      'Split a public-domain story by section before making windows. Lowercase, tokenize and build a training vocabulary with one unknown token.',
      'Create center–context pairs within two words, staying inside sentences. Print pairs for one short sentence to catch boundary errors.',
      'Use a 32-dimensional input embedding and a separate output matrix. Optimize full-softmax cross-entropy with shuffled pairs.',
      'Normalize input embeddings and list the five closest other words for ten frequent probes. Compare with untrained vectors and a unigram predictor.',
    ],
    deliver: 'Save the vocabulary, vectors and a neighbor table annotated with word frequencies.',
    metric: 'Measure held-out context loss and how often the same neighbors appear across three seeds.',
    limit:
      'Neighbors of rare words are unstable. The source text can encode stereotypes and a single vector mixes several meanings.',
    extend:
      'Compare radii of one and five with equal pair budgets. Look for a shift from grammatical to topical neighbors.',
    check: 'Audit pairs at sentence boundaries',
  },
  {
    title: 'Transformers',
    short: 'Transformers',
    project: 'Build a sequence reverser',
    topic: 'Attention',
    overview:
      'Teach a tiny Transformer to reverse a sequence of digits. Use its mistakes to see why token positions matter.',
    needs: 'Matrix multiplication, embeddings, softmax',
    goal: 'Implement scaled dot-product attention and test whether a decoder can see future targets.',
    question:
      'Can a model put tokens in the right order when all input positions are processed together?',
    why: 'Self-attention connects distant positions in one operation. The model still needs information about where each token came from.',
    method:
      'Project each token into queries, keys and values. A query scores each key, then softmax turns the row into weights for averaging values. Scaling by the square root of head width controls the score magnitude. In the decoder, hide future positions before softmax. Cross-attention reads the encoder’s output.',
    math: 'Attention(Q,K,V) = softmax(QKᵀ / √dₖ + mask) V\nUse 0 for allowed entries and −∞ for forbidden ones.',
    flow: ['Digits', 'Encoder', 'Cross-attend', 'Decoder', 'Reverse'],
    compute: 'CPU · one encoder and one decoder block',
    steps: [
      'Generate unique training and validation strings of 4–8 digits. Add start, end and padding symbols. Shift targets right for decoder inputs.',
      'Use width 32, two heads, positional encodings, residual paths, layer normalization and a small feed-forward layer. Implement attention with tensor operations.',
      'Mask padding and future positions. Change a future input and verify earlier decoder logits stay fixed in evaluation mode.',
      'Train with teacher forcing. Decode greedily from the start token, then repeat without positional information. Hold out lengths 9–12 for a separate test.',
    ],
    deliver:
      'Publish the attention code, a causal mask test and a cross-attention heatmap for a correctly reversed string.',
    metric: 'Report exact sequence match by length plus token accuracy excluding padding.',
    limit:
      'Reversing synthetic digits tests order and copying. It gives little evidence about natural-language translation.',
    extend:
      'Compare sinusoidal and learned positions on lengths beyond training. Allocate enough position slots first.',
    check: 'Prove future tokens cannot change earlier logits',
  },
  {
    title: 'Masked language modeling',
    short: 'BERT',
    project: 'Recover missing words',
    topic: 'Language',
    overview:
      'Hide words in short sentences and use both sides of the gap to reconstruct them. Compare the result with a left-context model.',
    needs: 'Encoder blocks, masks, token-level loss',
    goal: 'Separate corruption of the inputs from selection of positions that contribute to loss.',
    question: 'How much does right-hand context help when the first half of a sentence is ambiguous?',
    why: 'Masked prediction creates training labels from ordinary text while enabling a representation to use both directions.',
    method:
      'BERT selects about 15% of eligible tokens. For selected positions it usually substitutes a mask, sometimes inserts a random token and sometimes keeps the original. The target always remains the original token. Only selected positions contribute to this loss. This project isolates that objective and omits next-sentence prediction.',
    math: 'L = −Σᵢ∈M log p(xᵢ | corrupted sequence) / |M|\nM contains selected positions, including unchanged ones.',
    flow: ['Text', 'Corrupt', 'Encoder', 'Vocabulary', 'Masked loss'],
    compute: 'CPU · short texts and a 64-wide encoder',
    steps: [
      'Split a story by chapter, then build a 2,000-token training vocabulary. Pad or crop to 32 tokens. Keep a clean copy of every target.',
      'Choose eligible positions excluding padding and special tokens. Use an 80/10/10 mask, random and unchanged split. Skip batches with no targets.',
      'Train a two-layer encoder and a vocabulary head. Set labels outside the selection to −100 for PyTorch cross-entropy.',
      'Freeze validation masks once. Compare with a causally masked encoder trained on the same corruptions. Inspect examples where only the right context disambiguates the answer.',
    ],
    deliver:
      'Include the collator, a decoded batch with targets marked and a table of cloze predictions.',
    metric:
      'Report top-1 and top-5 accuracy on replaced-by-mask tokens and mean loss on all selected tokens.',
    limit:
      'A small corpus encourages memorization. Unchanged selected tokens can make aggregate accuracy optimistic.',
    extend:
      'Mask contiguous spans instead of isolated tokens and keep the total number of targets constant.',
    check: 'Check every loss label against the clean sequence',
  },
  {
    title: 'Autoregressive language models',
    short: 'GPT',
    project: 'Train a character-level GPT',
    topic: 'Language',
    overview:
      'Train a decoder to predict one character at a time. Separate the quality of its probability estimates from the style of its samples.',
    needs: 'Causal attention, train–validation splits, logarithms',
    goal: 'Align next-token targets and measure perplexity on unseen text.',
    question:
      'How much does a longer prefix improve next-character prediction under a fixed training budget?',
    why: 'Autoregressive prediction turns a sequence into many supervised examples. The GPT-2 report asks what capabilities emerge at scale. Here you can isolate context length.',
    method:
      'A decoder sees only the current and earlier positions. Every output predicts the following character, so a window of length T + 1 supplies T input–target pairs. At generation time divide the logits by a positive temperature, sample a character, append it and repeat. Temperature changes decoding without updating weights.',
    math: 'p(x) = ∏ₜ p(xₜ | x₁, …, xₜ₋₁)\nPerplexity = exp(mean negative log likelihood)',
    flow: ['Prefix', 'Causal block', 'Logits', 'Sample', 'Append'],
    compute: 'CPU · 100 KB text, width 64. GPU for longer runs.',
    steps: [
      'Reserve the last section of a public-domain text for validation. Create a character vocabulary from training text with a fallback symbol.',
      'Initialize two decoder blocks with four heads and a 64-character context. Test the shifted labels on the word “paper”.',
      'Compare context windows of 16 and 64 with the same number of training characters. Score the same held-out target positions.',
      'Sample from fixed prompts at temperatures 0.6 and 1.1 with recorded seeds. Check long matching substrings against the training set.',
    ],
    deliver:
      'Keep a checkpoint, an inference script, perplexities and unedited samples with their prompts.',
    metric:
      'Compare bits per character by dividing mean loss in nats by ln(2). Count repeated four-character groups in generated text.',
    limit:
      'Character perplexity is not comparable with word perplexity. Fluent snippets can be copied passages.',
    extend: 'Add a smoothed bigram baseline. Identify characters on which context adds little.',
    check: 'Verify the one-character target shift',
  },
  {
    title: 'Multimodal AI',
    short: 'CLIP',
    project: 'Match pictures to captions',
    topic: 'Multimodal',
    overview:
      'Draw colored shapes in code and learn a shared space for their images and descriptions. Withhold a combination such as blue triangles.',
    needs: 'CNNs, embeddings, cosine similarity',
    goal: 'Construct a contrastive batch and evaluate retrieval in both directions.',
    question:
      'Can separate image and text encoders agree on a concept they have never seen in that particular combination?',
    why: 'A text description can serve as a search query for an image. Training both encoders together makes their similarities directly comparable.',
    method:
      'CLIP projects images and text into a shared space. Normalize each vector and compute every image–text dot product in a batch. In a batch with one unique description per image, the diagonal gives the correct matches. Cross-entropy across rows and columns rewards finding the correct pair in either direction.',
    math: 'S = normalize(I) normalize(T)ᵀ / τ\nL = (CE(S, labels) + CE(Sᵀ, labels)) / 2',
    flow: ['Image + text', 'Two encoders', 'Normalize', 'Scores', 'Rank'],
    compute: 'CPU · synthetic 32 × 32 images',
    steps: [
      'Generate four shapes in six colors with random size and location. Reserve four combinations, keeping each color and shape represented in training.',
      'Encode images with two convolution blocks and captions with averaged token embeddings. Project both to 32 dimensions.',
      'Sample eight distinct captions per batch so valid duplicate descriptions never become negatives. Start with a fixed temperature of 0.1.',
      'Rank a gallery with one image per caption. Repeat on fresh drawings and compare with shuffled captions. Separate seen from withheld combinations.',
    ],
    deliver:
      'Provide a generator, a labeled similarity matrix and a gallery of the top three results for each held-out query.',
    metric:
      'Measure recall at 1 and 3 in both directions. Report the gallery size alongside each score.',
    limit:
      'A color shortcut can look impressive when there are few color-matched distractors. Synthetic drawings lack the ambiguity of real photographs.',
    extend: 'Replace the background with random textures and re-evaluate the same trained encoders.',
    check: 'Remove duplicate descriptions from each batch',
  },
  {
    title: 'Denoising diffusion',
    short: 'Diffusion',
    project: 'Generate a ring of points',
    topic: 'Generative AI',
    overview:
      'Start with a two-dimensional ring, destroy it with Gaussian noise and learn to sample new points by reversing the process.',
    needs: 'Gaussian variables, mean squared error, multilayer networks',
    goal: 'Implement a forward noise schedule and check the reverse sampler at the final step.',
    question:
      'Can a model learn a distribution by solving a sequence of simpler noise prediction tasks?',
    why: 'The two-dimensional setting lets you see individual reverse steps and catch mistakes that a single loss curve would hide.',
    method:
      'Choose a variance β for each step. Let α = 1 − β and let ᾱ be the cumulative product. Draw any noisy state directly using ᾱ. Train a time-conditioned network to predict the sampled noise. During generation, use the prediction to shift the mean toward cleaner points and inject the scheduled noise except at the last step.',
    math: 'xₜ = √ᾱₜ x₀ + √(1−ᾱₜ) ε\nμₜ = (xₜ − βₜ ε̂ / √(1−ᾱₜ)) / √αₜ',
    flow: ['Ring', 'Add noise', 'Predict ε', 'Reverse', 'Samples'],
    compute: 'CPU · 2D points. A GPU helps for image diffusion.',
    steps: [
      'Sample angles uniformly and radii from a narrow distribution around 1. Plot the target and keep a separate evaluation sample.',
      'Use 200 steps with β rising linearly from 0.0001 to 0.05. Inspect the terminal cloud and verify that little of the original ring remains.',
      'Concatenate normalized time with each noisy point. Train a two-layer MLP of width 64 to minimize mean squared error on injected noise.',
      'Begin with standard Gaussian points. Iterate the reverse mean and add noise with variance βₜ(1−ᾱₜ₋₁)/(1−ᾱₜ), taking ᾱ₀ = 1. Save five snapshots.',
    ],
    deliver:
      'Submit a sampler, a contact sheet of point clouds and matched histograms of generated and real radii.',
    metric:
      'Compare mean absolute radius error from 1 and counts in twelve equal angle bins. A good radius alone can hide missing sectors.',
    limit:
      'A planar ring is much simpler than image data. Noise loss alone does not measure sample diversity.',
    extend:
      'Replace the ring with two separated circles. Measure the fraction of samples assigned to each.',
    check: 'Test the zero-variance final step',
  },
  {
    title: 'Retrieval-augmented generation',
    short: 'Retrieval',
    project: 'Build an evidence-backed answerer',
    topic: 'Retrieval',
    overview:
      'Ask one generator the same questions with and without a small document index. Trace wrong answers back to the retrieval or generation stage.',
    needs: 'Text preprocessing, vector similarity, evaluation splits',
    goal: 'Measure retrieval coverage independently from answer correctness.',
    question: 'Does providing relevant passages actually improve answers on a fixed set of questions?',
    why: 'External passages can be updated and inspected. A generator may still ignore them or repeat an irrelevant passage.',
    method:
      'The original RAG work combines dense retrieval with generation and marginalizes over documents. For a smaller pipeline, rank short passages by TF–IDF cosine similarity, insert the top passages in the prompt and keep the generator fixed. A third condition with manually selected evidence estimates what better retrieval could buy.',
    math: 'score(q,d) = q · d / (‖q‖ ‖d‖)\nRecall@k = questions with gold evidence in top k / answerable questions',
    flow: ['Question', 'Rank', 'Passages', 'Generator', 'Answer'],
    compute: 'CPU · TF–IDF and FLAN-T5 small with short prompts',
    steps: [
      'Write 30 short fact cards with stable IDs. Write one question and accepted answers per card plus five questions the collection cannot answer. Set aside a final test set.',
      'Fit a TF–IDF index on cards only. Inspect the top three for development queries and choose k without looking at test answers.',
      'Run FLAN-T5 small with a fixed instruction, greedy decoding and a shared token limit. Compare no context, retrieved cards and manually supplied gold context.',
      'Record passage IDs, raw answers and whether the evidence supports each answer. Classify errors as missed evidence, ignored evidence or missing knowledge.',
    ],
    deliver:
      'Provide the index builder, question sheet, exact prompts and a per-question comparison table.',
    metric:
      'Compute recall@k on answerable questions, normalized exact match and abstention rate on unanswerable ones.',
    limit:
      'Lexical search struggles with paraphrases. Exact match also penalizes valid alternate wording. Manually review disagreements.',
    extend:
      'Add a plausible but irrelevant card to correct contexts and measure how often the answer flips.',
    check: 'Score retrieval separately from generation',
  },
  {
    title: 'Efficient fine-tuning',
    short: 'LoRA',
    project: 'Adapt a frozen classifier',
    topic: 'Adaptation',
    overview:
      'Fit a small text classifier with low-rank updates. Measure how much of the model you actually train and save.',
    needs: 'Matrix rank, transformer projections, classification',
    goal: 'Check which weights receive gradients and compare quality per trainable parameter.',
    question: 'How much can a small change to attention projections improve on a classifier head alone?',
    why: 'Keeping a shared backbone frozen allows several task-specific adapters to reuse it. The storage savings are straightforward to measure.',
    method:
      'LoRA adds a product of two thin matrices to a frozen matrix W. Initialize one factor randomly and the other at zero so the first output matches the base model. The rank r limits the space of updates. A classification head remains trainable in both conditions.',
    math: 'W′ = W + (α / r) BA\nFor W of size d × k, train r(d + k) adapter values.',
    flow: ['Text', 'Frozen W', 'Add BA', 'Pool', 'Label'],
    compute: 'CPU · short examples with DistilBERT. GPU recommended for larger sweeps.',
    steps: [
      'Create 200 balanced questions labeled as asking for a place or a time. Split by question template to prevent near-duplicates crossing splits.',
      'Load DistilBERT base uncased with a binary head. Freeze the encoder, train only the head and save validation predictions.',
      'Restart from the same initial weights. Add rank-four adapters to q_lin and v_lin with α = 8. Inspect named trainable parameters and test initial output equality in evaluation mode.',
      'Fit with the same data and budget. Save adapters and the head, reload them over a fresh base and compare logits.',
    ],
    deliver:
      'Share the split recipe, parameter counts, adapter files where permitted and a reload test.',
    metric:
      'Compare macro F1, trainable fraction, elapsed time and serialized bytes, listing the base model separately.',
    limit:
      'The full backbone still participates in the forward pass. A small adapter file does not guarantee fast inference or strong transfer.',
    extend: 'Sweep ranks 1, 4 and 8 at fixed α/r. Report uncertainty across seeds.',
    check: 'Confirm frozen weights and reloaded logits',
  },
  {
    title: 'Preference optimization',
    short: 'DPO',
    project: 'Publish a preference study',
    topic: 'Alignment',
    overview:
      'Use pairs of responses to teach a small decoder a formatting preference. Write a report that someone else can check and rerun.',
    needs: 'Autoregressive log probabilities, logistic loss, frozen models',
    goal: 'Implement a reference-relative preference loss and distinguish a learned preference from a length shortcut.',
    question: 'Can a model prefer answers with the requested units while preserving the correct number?',
    why: 'Direct preference optimization compares a policy with a frozen reference on paired completions. An apparent win can reflect a trivial cue such as response length.',
    method:
      'For a given prompt, sum completion-token log probabilities under both models. Subtract the reference score from the policy score for each response. Increase the difference between the preferred and rejected changes with a logistic objective. When both models start identical, the margin is zero and the first loss should be ln(2).',
    math: 's(y) = log π(y|x) − log πref(y|x)\nL = −log σ(β [s(chosen) − s(rejected)])',
    flow: ['Prompt + pair', 'Two models', 'Log ratios', 'Margin', 'Loss'],
    compute: 'CPU · reuse July’s tiny decoder. GPU for larger language models.',
    steps: [
      'Create prompts such as “Return 7 in meters” with responses “7 m” and “7 s”. Balance units and response lengths. Reserve unseen prompt patterns for evaluation.',
      'Warm up the decoder on valid completions until it can copy numbers. Save a frozen copy and a trainable copy. Disable dropout for the equality check.',
      'Mask the prompt and padding, include the end token and compute paired log ratios. Check the initial loss, then fit 200 training pairs with β = 0.1.',
      'Evaluate on unseen patterns. Repeat with shuffled choices as a control. Use the report template to publish your method, seeds, individual scores, failures and reproduction command.',
    ],
    deliver:
      'Publish a complete research report with a clean repository, example pairs, a limitations section and a link to the exact revision.',
    metric:
      'Measure held-out pair accuracy using the reference-relative margin, generated unit accuracy and numeric accuracy. Count ties separately.',
    limit:
      'Synthetic unit choices do not represent human preferences. A model can improve the pair score while damaging free generation.',
    extend:
      'Introduce longer rejected answers in training, then test on length-matched pairs to diagnose a shortcut.',
    check: 'Verify the initial loss is ln(2)',
  },
]
