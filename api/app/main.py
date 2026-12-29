from fastapi import FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.db import database_is_ready

app = FastAPI(title="Clinique Physio Mont-Royal", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins.split(","),
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.get("/health")
def health(response: Response) -> dict[str, str]:
    if database_is_ready():
        return {"status": "ok", "database": "ok"}
    response.status_code = 503
    return {"status": "degraded", "database": "unavailable"}
