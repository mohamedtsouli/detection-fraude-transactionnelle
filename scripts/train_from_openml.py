
"""
Script optionnel pour entraîner le projet sur le dataset public OpenML 42175
(CreditCardFraudDetection) dans un environnement avec accès Internet.
"""
import json
from pathlib import Path
import joblib
import pandas as pd
from sklearn.datasets import fetch_openml
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    average_precision_score, precision_recall_curve, roc_auc_score,
    precision_score, recall_score, f1_score, accuracy_score
)
from sklearn.model_selection import train_test_split

BASE_DIR = Path(__file__).resolve().parent.parent


def main():
    dataset = fetch_openml(data_id=42175, as_frame=True, parser="auto")
    frame = dataset.frame.copy()

    # Normalisation minimale des noms
    target_col = "Class" if "Class" in frame.columns else frame.columns[-1]
    frame[target_col] = frame[target_col].astype(int)

    X = frame.drop(columns=[target_col])
    y = frame[target_col]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    model = RandomForestClassifier(
        n_estimators=200,
        max_depth=12,
        min_samples_leaf=2,
        class_weight="balanced_subsample",
        random_state=42,
        n_jobs=-1
    )
    model.fit(X_train, y_train)

    proba = model.predict_proba(X_test)[:, 1]
    precision, recall, thresholds = precision_recall_curve(y_test, proba)
    f2_scores = (5 * precision * recall) / (4 * precision + recall + 1e-9)
    best_idx = int(f2_scores[:-1].argmax())
    threshold = float(thresholds[best_idx])

    pred = (proba >= threshold).astype(int)

    metadata = {
        "model_name": "RandomForestClassifier",
        "threshold": threshold,
        "features": list(X.columns),
        "metrics_test": {
            "roc_auc": float(roc_auc_score(y_test, proba)),
            "average_precision": float(average_precision_score(y_test, proba)),
            "accuracy": float(accuracy_score(y_test, pred)),
            "precision": float(precision_score(y_test, pred)),
            "recall": float(recall_score(y_test, pred)),
            "f1": float(f1_score(y_test, pred)),
        },
        "dataset": {
            "type": "openml_42175_creditcardfrauddetection",
            "rows": int(frame.shape[0]),
            "fraud_rate": float(y.mean())
        }
    }

    joblib.dump(model, BASE_DIR / "models" / "fraud_model.joblib")
    (BASE_DIR / "models" / "metadata.json").write_text(
        json.dumps(metadata, indent=2, ensure_ascii=False),
        encoding="utf-8"
    )
    print("Modèle OpenML enregistré avec succès.")


if __name__ == "__main__":
    main()
