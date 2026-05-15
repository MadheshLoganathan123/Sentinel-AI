from fastapi import FastAPI
from app.api import endpoints
from app.utils.config import settings
from app.utils.logger import get_logger

logger = get_logger(__name__)

app = FastAPI(
    title="Sentinel AI Analysis API",
    description="Backend for Sentinel Reddit Moderation Assistant",
    version="1.0.0"
)

app.include_router(endpoints.router, prefix="/api/v1")

@app.on_event("startup")
async def startup_event():
    logger.info("Starting Sentinel AI Analysis API")

@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "Sentinel"}
