
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"


def test_predict():
    payload = {
        "amount": 1850.75,
        "hour": 2,
        "distance_from_home": 110.2,
        "distance_from_last_transaction": 87.4,
        "ratio_to_median_purchase_price": 6.2,
        "used_chip": 0,
        "used_pin_number": 0,
        "online_order": 1,
        "foreign_transaction": 1,
        "high_risk_country": 1,
        "velocity_1h": 5,
        "velocity_24h": 16,
        "merchant_risk_score": 0.83,
        "device_trust_score": 0.18,
        "weekend_transaction": 1,
        "customer_tenure_days": 75
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "fraud_probability" in data
    assert "prediction" in data
