from fastapi.testclient import TestClient
from app.main import app


def test_sources_health():
    client = TestClient(app)
    resp = client.get("/api/v1/sources/health")
    assert resp.status_code == 200
    assert resp.json()["module"] == "sources"
