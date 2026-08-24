import rawModelWeights from './modelWeights.json';

export interface TreeNode {
  f?: number; // feature index
  t?: number; // split threshold
  l?: TreeNode; // left child
  r?: TreeNode; // right child
  v?: number; // leaf prediction value
}

export interface ModelMetrics {
  mae: number;
  rmse: number;
  r2Score: number;
  trainSampleCount: number;
  testSampleCount: number;
  totalSampleCount: number;
}

export interface SerializedRandomForestModel {
  modelType: string;
  library: string;
  libraryVersion: string;
  datasetType: string;
  datasetNotes: string;
  hyperparameters: {
    nEstimators: number;
    maxDepth: number;
    minSamplesLeaf: number;
    randomState: number;
  };
  featureNames: string[];
  featureDescriptions: string[];
  metrics: ModelMetrics;
  destinationMap: Record<string, number>;
  dayTypeMap: Record<string, number>;
  weatherMap: Record<string, number>;
  trees: TreeNode[];
}

// Load and validate model artifact at module load time
let modelInstance: SerializedRandomForestModel | null = null;
let modelLoadError: string | null = null;

try {
  if (rawModelWeights && Array.isArray(rawModelWeights.trees) && rawModelWeights.trees.length > 0) {
    modelInstance = rawModelWeights as SerializedRandomForestModel;
  } else {
    modelLoadError = 'Serialized Random Forest artifact is invalid or empty.';
    console.error(`[ML Inference] ${modelLoadError}`);
  }
} catch (err: any) {
  modelLoadError = err?.message || 'Failed to load Random Forest model weights.';
  console.error('[ML Inference] Model initialization failed:', err);
}

/**
 * Traverses a single binary decision tree to a leaf node
 */
function traverseTree(node: TreeNode, features: number[]): number {
  if (node.v !== undefined) {
    return node.v;
  }
  if (node.f !== undefined && node.t !== undefined && node.l && node.r) {
    const featureVal = features[node.f];
    return featureVal <= node.t
      ? traverseTree(node.l, features)
      : traverseTree(node.r, features);
  }
  return 0;
}

/**
 * Vectorizes feature inputs into the exact 6-dimensional array used during Phase 1 training
 * Feature order:
 *  0: destinationIndex [0..N-1]
 *  1: hour [0..23]
 *  2: dayTypeIndex [0: Weekday, 1: Weekend, 2: Festival/Holiday]
 *  3: month [0..11]
 *  4: weatherIndex [0: Clear & Sunny, 1: Pleasant & Cool, 2: Hot & Humid, 3: Rainy]
 *  5: isHoliday [0 or 1]
 */
export function encodeFeatures(
  destinationId: string,
  hour: number,
  dayType: string,
  month: number,
  weather: string,
  isHolidayInput?: boolean
): number[] {
  // 1. Destination encoding
  let destIdx = 0;
  if (modelInstance && modelInstance.destinationMap && destinationId in modelInstance.destinationMap) {
    destIdx = modelInstance.destinationMap[destinationId];
  } else if (modelInstance?.destinationMap) {
    // Fallback: search key case-insensitively or default to 0
    const lowerId = destinationId.toLowerCase();
    const foundKey = Object.keys(modelInstance.destinationMap).find(k => k.toLowerCase() === lowerId);
    destIdx = foundKey ? modelInstance.destinationMap[foundKey] : 0;
  }

  // 2. Hour [0..23]
  const clampedHour = Math.max(0, Math.min(23, Math.floor(hour % 24)));

  // 3. Day Type encoding: 0 = Weekday, 1 = Weekend, 2 = Festival/Holiday
  let dayTypeIdx = 0;
  if (dayType.includes('Festival') || dayType.includes('Holiday')) {
    dayTypeIdx = 2;
  } else if (dayType.includes('Weekend')) {
    dayTypeIdx = 1;
  } else {
    dayTypeIdx = 0;
  }

  // 4. Month [0..11]
  const clampedMonth = Math.max(0, Math.min(11, Math.floor(month % 12)));

  // 5. Weather encoding: 0 = Clear & Sunny, 1 = Pleasant & Cool, 2 = Hot & Humid, 3 = Rainy
  let weatherIdx = 0;
  if (weather.includes('Pleasant')) {
    weatherIdx = 1;
  } else if (weather.includes('Hot') || weather.includes('Humid')) {
    weatherIdx = 2;
  } else if (weather.includes('Rain') || weather.includes('Monsoon')) {
    weatherIdx = 3;
  } else {
    weatherIdx = 0; // Clear & Sunny
  }

  // 6. Holiday binary flag
  const isHoliday = isHolidayInput !== undefined
    ? (isHolidayInput ? 1 : 0)
    : (dayTypeIdx === 2 ? 1 : 0);

  return [destIdx, clampedHour, dayTypeIdx, clampedMonth, weatherIdx, isHoliday];
}

export interface RFInferenceResult {
  predictedCrowd: number;
  status: 'trained_random_forest' | 'fallback_heuristic';
  treeCount: number;
  metrics?: ModelMetrics;
  error?: string;
}

/**
 * Predicts crowd count using the loaded Random Forest Regressor
 */
export function runRandomForestInference(
  destinationId: string,
  hour: number,
  dayType: string,
  month: number,
  weather: string,
  isHoliday?: boolean
): RFInferenceResult {
  if (!modelInstance || !modelInstance.trees || modelInstance.trees.length === 0) {
    const err = modelLoadError || 'Random Forest model not loaded.';
    console.warn(`[ML Inference Warning] Falling back to heuristic model. Cause: ${err}`);
    return {
      predictedCrowd: -1,
      status: 'fallback_heuristic',
      treeCount: 0,
      error: err
    };
  }

  // Check if destination is registered in the trained 6-destination Random Forest model
  const isRegisteredInModel = modelInstance.destinationMap && (
    destinationId in modelInstance.destinationMap ||
    Object.keys(modelInstance.destinationMap).some(k => k.toLowerCase() === destinationId.toLowerCase())
  );

  if (!isRegisteredInModel) {
    return {
      predictedCrowd: -1,
      status: 'fallback_heuristic',
      treeCount: 0,
      error: `Destination '${destinationId}' is not among the 6 trained Random Forest indices (0-5). Using diurnal archetype fallback.`
    };
  }

  try {
    const featureVector = encodeFeatures(destinationId, hour, dayType, month, weather, isHoliday);
    
    // Ensemble mean across all decision trees
    let ensembleSum = 0;
    const numTrees = modelInstance.trees.length;
    for (let i = 0; i < numTrees; i++) {
      ensembleSum += traverseTree(modelInstance.trees[i], featureVector);
    }

    const meanPrediction = ensembleSum / numTrees;
    const finalPredictedCrowd = Math.max(0, Math.round(meanPrediction));

    return {
      predictedCrowd: finalPredictedCrowd,
      status: 'trained_random_forest',
      treeCount: numTrees,
      metrics: modelInstance.metrics
    };
  } catch (inferenceErr: any) {
    const errMsg = inferenceErr?.message || 'Error during Random Forest tree traversal.';
    console.error(`[ML Inference Error] Traversal failed: ${errMsg}`);
    return {
      predictedCrowd: -1,
      status: 'fallback_heuristic',
      treeCount: 0,
      error: errMsg
    };
  }
}

/**
 * Returns the actual Phase 1 training & evaluation metrics directly from the model artifact
 */
export function getModelMetadata(): {
  isAvailable: boolean;
  metrics: ModelMetrics | null;
  hyperparameters: SerializedRandomForestModel['hyperparameters'] | null;
  datasetType: string;
  datasetNotes: string;
  library: string;
  libraryVersion: string;
  featureNames: string[];
} {
  if (!modelInstance) {
    return {
      isAvailable: false,
      metrics: null,
      hyperparameters: null,
      datasetType: 'Unavailable',
      datasetNotes: modelLoadError || 'Model not loaded',
      library: 'None',
      libraryVersion: 'None',
      featureNames: []
    };
  }

  return {
    isAvailable: true,
    metrics: modelInstance.metrics,
    hyperparameters: modelInstance.hyperparameters,
    datasetType: modelInstance.datasetType,
    datasetNotes: modelInstance.datasetNotes,
    library: modelInstance.library,
    libraryVersion: modelInstance.libraryVersion,
    featureNames: modelInstance.featureNames
  };
}
