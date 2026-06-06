"""Backend API tests for Ramyadevi Vijaykumar portfolio site."""
import os
import time
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL") or os.environ.get(
    "BACKEND_URL"
)
if not BASE_URL:
    # fall back to reading frontend env
    env_path = "/app/frontend/.env"
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip()
                    break

assert BASE_URL, "REACT_APP_BACKEND_URL must be set"
BASE_URL = BASE_URL.rstrip("/")


@pytest.fixture(scope="session")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root / Health ----------
class TestRoot:
    def test_root_message(self, api):
        r = api.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        body = r.json()
        assert "message" in body
        assert "Ramyadevi" in body["message"]


# ---------- Profile ----------
class TestProfile:
    def test_profile_payload(self, api):
        r = api.get(f"{BASE_URL}/api/profile")
        assert r.status_code == 200
        data = r.json()
        for key in ("name", "title", "email", "linkedin", "github"):
            assert key in data, f"missing key {key}"
        assert data["name"] == "Ramyadevi Vijaykumar"
        assert "@" in data["email"]
        assert data["linkedin"].startswith("https://")
        assert data["github"].startswith("https://")


# ---------- Contact endpoints ----------
class TestContact:
    def test_create_contact_valid(self, api):
        payload = {
            "name": "TEST_Recruiter",
            "email": "test_recruiter@example.com",
            "subject": "TEST_Opportunity",
            "message": "TEST_Hello, this is a test message.",
        }
        r = api.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["subject"] == payload["subject"]
        assert data["message"] == payload["message"]
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data
        # store for next test
        TestContact._created_id = data["id"]
        TestContact._created_email = data["email"]

    def test_list_contact_includes_new(self, api):
        r = api.get(f"{BASE_URL}/api/contact")
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        assert len(items) >= 1
        # newest first ordering: first item's created_at should be >= second
        if len(items) >= 2:
            assert items[0]["created_at"] >= items[1]["created_at"]
        # our just-created message should be present
        ids = [i["id"] for i in items]
        assert getattr(TestContact, "_created_id", None) in ids

    def test_contact_invalid_email(self, api):
        payload = {
            "name": "TEST_Bad",
            "email": "not-an-email",
            "subject": "x",
            "message": "hi",
        }
        r = api.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422

    def test_contact_missing_name(self, api):
        payload = {
            "email": "ok@example.com",
            "subject": "x",
            "message": "hi",
        }
        r = api.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422

    def test_contact_missing_message(self, api):
        payload = {
            "name": "TEST_NoMsg",
            "email": "ok@example.com",
            "subject": "x",
        }
        r = api.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422

    def test_contact_empty_name(self, api):
        payload = {
            "name": "",
            "email": "ok@example.com",
            "message": "hi",
        }
        r = api.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422


# ---------- Resume file reachable ----------
class TestStaticResume:
    def test_resume_pdf_reachable(self, api):
        r = api.get(f"{BASE_URL}/Ramyadevi_Vijaykumar_Resume.pdf", timeout=20)
        assert r.status_code == 200, f"Expected 200 got {r.status_code}"
        # Should look like a PDF
        ct = r.headers.get("content-type", "").lower()
        assert "pdf" in ct or r.content[:4] == b"%PDF", (
            f"Unexpected content-type={ct} firstBytes={r.content[:8]!r}"
        )
