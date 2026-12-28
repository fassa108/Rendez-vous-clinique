import pytest
from fastapi.testclient import TestClient
from sqlalchemy import text

from app import main
from app.core.db import engine

client = TestClient(main.app)


def test_health_ok() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "ok"}


def test_health_quand_la_base_est_en_panne(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(main, "database_is_ready", lambda: False)

    response = client.get("/health")

    assert response.status_code == 503
    assert response.json() == {"status": "degraded", "database": "unavailable"}


def test_les_migrations_activent_les_extensions() -> None:
    with engine.connect() as connection:
        extensions = set(connection.scalars(text("SELECT extname FROM pg_extension")))

    assert {"btree_gist", "vector"} <= extensions
