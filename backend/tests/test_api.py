from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_analyze_endpoint_valid_payload():
    response = client.post(
        "/api/analyze",
        json={"title": "Nike Shoes", "brand": "Nike", "metadata": {}},
    )
    assert response.status_code == 200
    assert response.json()["product"]["title"] == "Nike Shoes"


def test_analyze_endpoint_requires_title():
    response = client.post("/api/analyze", json={"brand": "Brand"})
    assert response.status_code == 422
