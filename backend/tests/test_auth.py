from fastapi.testclient import TestClient
from app.main import app


def test_auth_me():
    client = TestClient(app)
    resp = client.get("/api/v1/auth/me")
    assert resp.status_code == 200
    body = resp.json()
    assert body["email"] == "admin@example.com"
