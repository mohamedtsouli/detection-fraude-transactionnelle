
import json
from pathlib import Path
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import (
    average_precision_score,
    precision_recall_curve,
    roc_auc_score,
    precision_score,
    recall_score,
    f1_score,
    accuracy_score,
)
from sklearn.model_selection import train_test_split

BASE_DIR = Path(__file__).resolve().parent.parent


def generate_demo_dataset(n: int = 25000, random_state: int = 42) -> pd.DataFrame:
    rng = np.random.default_rng(random_state)

    amount = np.clip(rng.lognormal(mean=3.0, sigma=1.0, size=n), 1, 5000)
    hour = rng.integers(0, 24, size=n)
    distance_from_home = np.clip(rng.gamma(shape=2.1, scale=7.0, size=n), 0, 500)
    distance_from_last_transaction = np.clip(rng.gamma(shape=1.8, scale=5.0, size=n), 0, 300)
    ratio_to_median_purchase_price = np.clip(rng.lognormal(mean=0.05, sigma=0.75, size=n), 0.05, 15)
    used_chip = rng.binomial(1, 0.58, size=n)
    used_pin_number = rng.binomial(1, 0.65, size=n)
    online_order = rng.binomial(1, 0.35, size=n)
    foreign_transaction = rng.binomial(1, 0.06, size=n)
    high_risk_country = rng.binomial(1, 0.02, size=n)
    velocity_1h = np.clip(rng.poisson(lam=1.0, size=n), 0, 12)
    velocity_24h = np.clip(velocity_1h + rng.poisson(lam=4.0, size=n), 0, 35)
    merchant_risk_score = np.clip(rng.beta(a=1.6, b=5.0, size=n), 0.01, 0.99)
    device_trust_score = np.clip(rng.beta(a=5.4, b=2.2, size=n), 0.01, 0.99)
    weekend_transaction = rng.binomial(1, 0.28, size=n)
    customer_tenure_days = np.clip(rng.gamma(shape=5.0, scale=110, size=n), 1, 4000)
    is_night = ((hour <= 5) | (hour >= 23)).astype(int)

    risk = (
        -5.7
        + 0.00055 * amount
        + 0.020 * distance_from_home
        + 0.025 * distance_from_last_transaction
        + 1.4 * np.log1p(ratio_to_median_purchase_price)
        + 1.2 * online_order
        + 1.6 * foreign_transaction
        + 2.0 * high_risk_country
        - 0.7 * used_chip
        - 1.15 * used_pin_number
        + 0.23 * velocity_1h
        + 0.06 * velocity_24h
        + 2.5 * merchant_risk_score
        - 2.3 * device_trust_score
        + 0.7 * is_night
        - 0.00065 * customer_tenure_days
        + 0.25 * weekend_transaction
    )
    risk += 2.0 * (online_order * foreign_transaction)
    risk += 1.5 * (((amount > 900) & (used_pin_number == 0)).astype(int))
    risk += 1.3 * (((velocity_1h >= 4) | (velocity_24h >= 12)).astype(int))
    risk += 1.3 * ((ratio_to_median_purchase_price >= 4.0).astype(int))
    risk += 1.1 * ((merchant_risk_score >= 0.7).astype(int))
    risk += 1.2 * (((device_trust_score <= 0.25) & online_order).astype(int))
    risk += 0.9 * (((foreign_transaction == 1) & (distance_from_home >= 50)).astype(int))
    risk += rng.normal(0, 0.35, size=n)

    prob = 1 / (1 + np.exp(-risk))
    is_fraud = rng.binomial(1, prob, size=n)

    return pd.DataFrame({
        "amount": amount.round(2),
        "hour": hour,
        "distance_from_home": distance_from_home.round(2),
        "distance_from_last_transaction": distance_from_last_transaction.round(2),
        "ratio_to_median_purchase_price": ratio_to_median_purchase_price.round(3),
        "used_chip": used_chip,
        "used_pin_number": used_pin_number,
        "online_order": online_order,
        "foreign_transaction": foreign_transaction,
        "high_risk_country": high_risk_country,
        "velocity_1h": velocity_1h,
        "velocity_24h": velocity_24h,
        "merchant_risk_score": merchant_risk_score.round(3),
        "device_trust_score": device_trust_score.round(3),
        "weekend_transaction": weekend_transaction,
        "customer_tenure_days": customer_tenure_days.astype(int),
        "is_fraud": is_fraud
    })


def main():
    df = generate_demo_dataset()
    data_dir = BASE_DIR / "data"
    models_dir = BASE_DIR / "models"
    data_dir.mkdir(exist_ok=True)
    models_dir.mkdir(exist_ok=True)

    df.to_csv(data_dir / "demo_transactions.csv", index=False)

    X = df.drop(columns="is_fraud")
    y = df["is_fraud"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    model = GradientBoostingClassifier(random_state=42)
    model.fit(X_train, y_train)

    proba = model.predict_proba(X_test)[:, 1]
    precision, recall, thresholds = precision_recall_curve(y_test, proba)
    f2_scores = (5 * precision * recall) / (4 * precision + recall + 1e-9)
    best_idx = int(np.nanargmax(f2_scores[:-1]))
    threshold = float(thresholds[best_idx])

    pred = (proba >= threshold).astype(int)

    metrics = {
        "roc_auc": float(roc_auc_score(y_test, proba)),
        "average_precision": float(average_precision_score(y_test, proba)),
        "accuracy": float(accuracy_score(y_test, pred)),
        "precision": float(precision_score(y_test, pred)),
        "recall": float(recall_score(y_test, pred)),
        "f1": float(f1_score(y_test, pred)),
    }

    metadata = {
        "model_name": "GradientBoostingClassifier",
        "threshold": threshold,
        "features": list(X.columns),
        "metrics_test": metrics,
        "dataset": {
            "type": "synthetic_demo_data",
            "rows": int(df.shape[0]),
            "fraud_rate": float(df["is_fraud"].mean())
        }
    }

    joblib.dump(model, models_dir / "fraud_model.joblib")
    (models_dir / "metadata.json").write_text(
        json.dumps(metadata, indent=2, ensure_ascii=False),
        encoding="utf-8"
    )

    print("Entraînement terminé.")
    print(json.dumps(metadata, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
