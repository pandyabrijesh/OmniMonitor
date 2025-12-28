from fastapi.testclient import TestClient
from app.main import app


def test_electronic_media_dashboard():
    client = TestClient(app)
    resp = client.get("/api/v1/electronic-media/dashboard")
    assert resp.status_code == 200
