from fastapi import FastAPI, Response

from app.core.db import database_is_ready

app = FastAPI(title="Clinique Physio Mont-Royal", version="0.1.0")


@app.get("/health")
def health(response: Response) -> dict[str, str]:
    if database_is_ready():
        return {"status": "ok", "database": "ok"}
    response.status_code = 503
    return {"status": "degraded", "database": "unavailable"}
