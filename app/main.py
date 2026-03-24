from pathlib import Path
import json
import joblib
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "fraud_model.joblib"
METADATA_PATH = BASE_DIR / "models" / "metadata.json"

model = joblib.load(MODEL_PATH)
metadata = json.loads(METADATA_PATH.read_text(encoding="utf-8"))
FEATURES = metadata["features"]
THRESHOLD = float(metadata["threshold"])


class TransactionRequest(BaseModel):
    amount: float = Field(..., ge=0)
    hour: int = Field(..., ge=0, le=23)
    distance_from_home: float = Field(..., ge=0)
    distance_from_last_transaction: float = Field(..., ge=0)
    ratio_to_median_purchase_price: float = Field(..., ge=0)
    used_chip: int = Field(..., ge=0, le=1)
    used_pin_number: int = Field(..., ge=0, le=1)
    online_order: int = Field(..., ge=0, le=1)
    foreign_transaction: int = Field(..., ge=0, le=1)
    high_risk_country: int = Field(..., ge=0, le=1)
    velocity_1h: int = Field(..., ge=0)
    velocity_24h: int = Field(..., ge=0)
    merchant_risk_score: float = Field(..., ge=0, le=1)
    device_trust_score: float = Field(..., ge=0, le=1)
    weekend_transaction: int = Field(..., ge=0, le=1)
    customer_tenure_days: int = Field(..., ge=0)


class BatchRequest(BaseModel):
    transactions: list[TransactionRequest]


def _score_payload(payload: dict) -> dict:
    frame = pd.DataFrame([payload], columns=FEATURES)
    proba = float(model.predict_proba(frame)[0, 1])
    label = int(proba >= THRESHOLD)

    if proba >= 0.70:
        risk_level = "very_high"
    elif proba >= 0.35:
        risk_level = "high"
    elif proba >= THRESHOLD:
        risk_level = "medium"
    else:
        risk_level = "low"

    return {
        "fraud_probability": round(proba, 4),
        "threshold": round(THRESHOLD, 4),
        "prediction": label,
        "prediction_label": "fraud" if label == 1 else "legitimate",
        "risk_level": risk_level,
        "model_name": metadata["model_name"],
    }


app = FastAPI(
    title="API - Détection de fraude transactionnelle",
    version="1.0.0",
    description="Service REST pour scorer une transaction bancaire et estimer le risque de fraude."
)


@app.get("/")
def home():
    return {
        "message": "API de détection de fraude transactionnelle opérationnelle.",
        "docs": "/docs",
        "health": "/health",
        "predict": "/predict",
        "predict_batch": "/predict_batch"
    }


@app.get("/health")
def health():
    return {
        "status": "ok",
        "model_loaded": True,
        "threshold": THRESHOLD,
        "features_count": len(FEATURES)
    }


@app.post("/predict")
def predict(request: TransactionRequest):
    return _score_payload(request.model_dump())


@app.post("/predict_batch")
def predict_batch(request: BatchRequest):
    outputs = [_score_payload(item.model_dump()) for item in request.transactions]
    return {"count": len(outputs), "results": outputs}
