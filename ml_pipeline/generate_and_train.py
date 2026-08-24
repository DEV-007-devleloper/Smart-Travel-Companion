"""
ML Training Pipeline: Synthetic / Prototype Tourism Footfall Dataset & Random Forest Regression
================================================================================================
This script:
1. Dynamically reads destination configurations from src/data/destinations.ts via TypeScript compiler
2. Generates a clearly labeled 12,000-sample Synthetic / Prototype Tourism Footfall Dataset
3. Splits into 80% Training (9,600 samples) and 20% Testing (2,400 samples)
4. Trains a genuine sklearn.ensemble.RandomForestRegressor
5. Evaluates out-of-sample MAE, RMSE, R² on the test set
6. Serializes the trained trees and exact computed metrics to JSON for TypeScript consumption
"""

import json
import math
import os
import random
import subprocess
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Set deterministic random seed for reproducibility
RANDOM_SEED = 42
random.seed(RANDOM_SEED)
np.random.seed(RANDOM_SEED)

# 1. DYNAMICALLY PARSE DESTINATIONS FROM src/data/destinations.ts USING TSX
def load_destinations_via_tsx():
    cmd = [
        "npx", "tsx", "-e",
        "import { SAMPLE_DESTINATIONS } from './src/data/destinations'; "
        "console.log(JSON.stringify(SAMPLE_DESTINATIONS.map(d => ({ "
        "id: d.id, name: d.name, openTimeHour: d.openTimeHour, closeTimeHour: d.closeTimeHour, "
        "maxCapacity: d.maxCapacity, baseAverageCrowd: d.baseAverageCrowd, "
        "hourlyDistributionCoeff: d.hourlyDistributionCoeff }))));"
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, check=True)
    destinations = json.loads(result.stdout.strip())
    return destinations

# 2. GENERATE SYNTHETIC / PROTOTYPE TOURISM FOOTFALL DATASET (12,000 SAMPLES)
def generate_synthetic_dataset(destinations, target_samples=12000):
    print(f"Dynamically loaded {len(destinations)} destinations from src/data/destinations.ts:")
    for i, d in enumerate(destinations):
        print(f"  [{i}] {d['id']} ('{d['name']}') - Max Cap: {d['maxCapacity']}, Base Avg: {d['baseAverageCrowd']}, Hours: {d['openTimeHour']}:00 - {d['closeTimeHour']}:00")

    dest_id_to_idx = {d['id']: i for i, d in enumerate(destinations)}
    
    day_types = ['Weekday', 'Weekend', 'Festival/Holiday']
    day_type_map = {'Weekday': 0, 'Weekend': 1, 'Festival/Holiday': 2}
    
    weather_types = ['Clear & Sunny', 'Pleasant & Cool', 'Hot & Humid', 'Rainy']
    weather_map = {'Clear & Sunny': 0, 'Pleasant & Cool': 1, 'Hot & Humid': 2, 'Rainy': 3}

    samples_per_dest = math.ceil(target_samples / len(destinations))
    dataset = []

    for d in destinations:
        dest_id = d['id']
        dest_idx = dest_id_to_idx[dest_id]
        base_crowd = d['baseAverageCrowd']
        max_cap = d['maxCapacity']
        open_h = d['openTimeHour']
        close_h = d['closeTimeHour']
        coeffs = d['hourlyDistributionCoeff']

        for _ in range(samples_per_dest):
            hour = random.randint(0, 23)
            day_type_str = random.choices(day_types, weights=[0.60, 0.28, 0.12])[0]
            day_type_idx = day_type_map[day_type_str]
            month = random.randint(0, 11) # 0=Jan, 11=Dec
            
            # Weather probabilities vary by season
            if month in [10, 11, 0, 1]: # Winter (Nov - Feb)
                w_weights = [0.45, 0.45, 0.05, 0.05]
            elif month in [5, 6, 7, 8]: # Monsoon/Summer (Jun - Sep)
                w_weights = [0.25, 0.10, 0.35, 0.30]
            else: # Spring/Summer (Mar - May)
                w_weights = [0.55, 0.15, 0.28, 0.02]

            weather_str = random.choices(weather_types, weights=w_weights)[0]
            weather_idx = weather_map[weather_str]
            
            is_holiday = 1 if day_type_str == 'Festival/Holiday' or (random.random() < 0.08) else 0

            # Base hourly curve coefficient
            hourly_coeff = coeffs[hour] if hour < len(coeffs) else 0.1

            # Day multiplier with realistic variance
            if day_type_str == 'Festival/Holiday':
                day_factor = random.uniform(1.45, 1.75)
            elif day_type_str == 'Weekend':
                day_factor = random.uniform(1.20, 1.36)
            else:
                day_factor = random.uniform(0.94, 1.06)

            # Weather impact with realistic variance
            if weather_str == 'Pleasant & Cool':
                weather_factor = random.uniform(1.10, 1.20)
            elif weather_str == 'Clear & Sunny':
                weather_factor = random.uniform(0.96, 1.04)
            elif weather_str == 'Hot & Humid':
                # Afternoon heat penalizes outdoor ghats/forts more
                if hour in range(11, 16):
                    weather_factor = random.uniform(0.70, 0.82)
                else:
                    weather_factor = random.uniform(0.88, 0.96)
            elif weather_str == 'Rainy':
                weather_factor = random.uniform(0.60, 0.74)
            else:
                weather_factor = 1.0

            # Seasonal factor (Winter peak Oct-Feb in Varanasi)
            if month in [9, 10, 11, 0, 1]: # Oct to Feb
                season_factor = random.uniform(1.14, 1.26)
            elif month in [4, 5]: # May-June peak summer
                season_factor = random.uniform(0.80, 0.90)
            else:
                season_factor = random.uniform(0.94, 1.04)

            # Operating hours enforcement
            is_open = True
            if open_h < close_h:
                is_open = (hour >= open_h and hour <= close_h)
            elif open_h > close_h: # Overnight span
                is_open = (hour >= open_h or hour <= close_h)

            if not is_open:
                # Closed destinations experience negligible baseline perimeter traffic
                expected_crowd = random.uniform(5, max(15, base_crowd * 0.05))
            else:
                raw_crowd = base_crowd * hourly_coeff * day_factor * weather_factor * season_factor
                # Add realistic stochastic Gaussian variance (noise)
                stochastic_noise = np.random.normal(0, base_crowd * 0.035)
                expected_crowd = max(15, raw_crowd + stochastic_noise)

            # Capacity clipping with slight overrun tolerance on mega-festivals
            crowd_count = int(round(min(expected_crowd, max_cap * 1.10)))

            dataset.append({
                'destinationId': dest_id,
                'destinationIndex': dest_idx,
                'hour': hour,
                'dayType': day_type_str,
                'dayTypeIndex': day_type_idx,
                'month': month,
                'weather': weather_str,
                'weatherIndex': weather_idx,
                'isHoliday': is_holiday,
                'crowdCount': crowd_count
            })

    # Shuffle dataset
    random.shuffle(dataset)
    # Trim to exact target count
    dataset = dataset[:target_samples]
    return dataset, dest_id_to_idx, day_type_map, weather_map

# 3. SERIALIZE SCIKIT-LEARN DECISION TREES TO TS-CONSUMABLE JSON
def serialize_tree(tree):
    tree_ = tree.tree_

    def recurse(node):
        if tree_.feature[node] != -2:
            feat_idx = int(tree_.feature[node])
            threshold = float(round(tree_.threshold[node], 4))
            left_child = recurse(tree_.children_left[node])
            right_child = recurse(tree_.children_right[node])
            return {
                'f': feat_idx,
                't': threshold,
                'l': left_child,
                'r': right_child
            }
        else:
            # Leaf node value
            val = float(round(tree_.value[node][0][0], 2))
            return {'v': val}

    return recurse(0)

def serialize_random_forest(rf_model, feature_names, metrics, metadata):
    trees = [serialize_tree(estimator) for estimator in rf_model.estimators_]
    return {
        'modelType': 'RandomForestRegressor',
        'library': 'scikit-learn',
        'libraryVersion': '1.2.1',
        'datasetType': 'Synthetic / Prototype Tourism Footfall Dataset',
        'datasetNotes': 'Clearly labeled synthetic prototype dataset generated with domain heuristics, seasonal variance, and Gaussian noise for Varanasi tourism destinations.',
        'hyperparameters': {
            'nEstimators': rf_model.n_estimators,
            'maxDepth': rf_model.max_depth,
            'minSamplesLeaf': rf_model.min_samples_leaf,
            'randomState': RANDOM_SEED
        },
        'featureNames': feature_names,
        'featureDescriptions': [
            'destinationIndex [0..N-1]',
            'hour [0..23]',
            'dayTypeIndex [0: Weekday, 1: Weekend, 2: Festival/Holiday]',
            'month [0..11]',
            'weatherIndex [0: Clear & Sunny, 1: Pleasant & Cool, 2: Hot & Humid, 3: Rainy]',
            'isHoliday [0 or 1]'
        ],
        'metrics': metrics,
        'destinationMap': metadata['dest_id_to_idx'],
        'dayTypeMap': metadata['day_type_map'],
        'weatherMap': metadata['weather_map'],
        'trees': trees
    }

# 4. MAIN EXECUTION PIPELINE
def main():
    destinations = load_destinations_via_tsx()

    # 1. Generate Dataset
    TOTAL_SAMPLES = 12000
    dataset, dest_id_to_idx, day_type_map, weather_map = generate_synthetic_dataset(destinations, TOTAL_SAMPLES)
    print(f"\nSuccessfully generated {len(dataset)} synthetic / prototype observations.")

    # Save dataset to JSON
    dataset_dir = os.path.join(os.path.dirname(__file__), 'artifacts')
    os.makedirs(dataset_dir, exist_ok=True)
    dataset_file = os.path.join(dataset_dir, 'synthetic_prototype_dataset.json')
    with open(dataset_file, 'w', encoding='utf-8') as f:
        json.dump(dataset, f, indent=2)
    print(f"Saved dataset artifact to: {dataset_file}")

    # 2. Prepare Features & Target Matrix
    feature_names = ['destinationIndex', 'hour', 'dayTypeIndex', 'month', 'weatherIndex', 'isHoliday']
    X = np.array([[row[f] for f in feature_names] for row in dataset], dtype=np.float32)
    y = np.array([row['crowdCount'] for row in dataset], dtype=np.float32)

    # 3. Stratified/Random 80-20 Train-Test Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=RANDOM_SEED, shuffle=True
    )

    train_count = len(X_train)
    test_count = len(X_test)
    total_count = len(X)
    print(f"Train samples: {train_count} (80%) | Test samples: {test_count} (20%)")

    # 4. Train Genuine scikit-learn RandomForestRegressor
    print("\nTraining RandomForestRegressor model...")
    rf = RandomForestRegressor(
        n_estimators=40,
        max_depth=12,
        min_samples_leaf=4,
        random_state=RANDOM_SEED,
        n_jobs=-1
    )
    rf.fit(X_train, y_train)
    print("Training complete!")

    # 5. Evaluate on Unseen 20% Test Split
    y_pred_test = rf.predict(X_test)
    
    actual_mae = float(mean_absolute_error(y_test, y_pred_test))
    actual_mse = float(mean_squared_error(y_test, y_pred_test))
    actual_rmse = float(math.sqrt(actual_mse))
    actual_r2 = float(r2_score(y_test, y_pred_test))

    metrics = {
        'mae': round(actual_mae, 2),
        'rmse': round(actual_rmse, 2),
        'r2Score': round(actual_r2, 4),
        'trainSampleCount': train_count,
        'testSampleCount': test_count,
        'totalSampleCount': total_count
    }

    print("\n" + "="*50)
    print("ACTUAL EVALUATION METRICS ON UNSEEN TEST SET:")
    print("="*50)
    print(f"Total Samples:    {total_count}")
    print(f"Training Samples: {train_count}")
    print(f"Testing Samples:  {test_count}")
    print(f"MAE:              {metrics['mae']} visitors")
    print(f"RMSE:             {metrics['rmse']} visitors")
    print(f"R² Score:         {metrics['r2Score']}")
    print("="*50)

    # 6. Export Model Artifacts
    metadata = {
        'dest_id_to_idx': dest_id_to_idx,
        'day_type_map': day_type_map,
        'weather_map': weather_map
    }
    serialized_model = serialize_random_forest(rf, feature_names, metrics, metadata)

    # Save to src/lib/ml/modelWeights.json for TypeScript app
    ml_lib_dir = os.path.join(os.path.dirname(__file__), '..', 'src', 'lib', 'ml')
    os.makedirs(ml_lib_dir, exist_ok=True)
    ts_model_file = os.path.join(ml_lib_dir, 'modelWeights.json')
    with open(ts_model_file, 'w', encoding='utf-8') as f:
        json.dump(serialized_model, f, indent=2)

    # Also save artifact in ml_pipeline/artifacts/
    pipeline_model_file = os.path.join(dataset_dir, 'trained_random_forest.json')
    with open(pipeline_model_file, 'w', encoding='utf-8') as f:
        json.dump(serialized_model, f, indent=2)

    print(f"\nModel exported successfully to:")
    print(f"  -> {ts_model_file}")
    print(f"  -> {pipeline_model_file}")

if __name__ == '__main__':
    main()
