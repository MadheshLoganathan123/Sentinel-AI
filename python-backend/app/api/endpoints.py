from fastapi import APIRouter, HTTPException
from app.models.schemas import ContentPayload, AnalysisResponse
from app.services.analysis_service import AnalysisService
from app.analytics.metrics_service import metrics_service
from app.utils.logger import get_logger

logger = get_logger(__name__)
router = APIRouter()
analysis_service = AnalysisService()

@router.post("/analyze/post", response_model=AnalysisResponse)
async def analyze_post(payload: ContentPayload):
    try:
        logger.info(f"Received post for analysis from {payload.author}")
        response = analysis_service.analyze_content(payload)
        metrics_service.log_analysis(payload.dict(), response.dict())
        return response
    except Exception as e:
        logger.error(f"Error analyzing post: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error during analysis")

@router.post("/analyze/comment", response_model=AnalysisResponse)
async def analyze_comment(payload: ContentPayload):
    try:
        logger.info(f"Received comment for analysis from {payload.author}")
        response = analysis_service.analyze_content(payload)
        metrics_service.log_analysis(payload.dict(), response.dict())
        return response
    except Exception as e:
        logger.error(f"Error analyzing comment: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error during analysis")

@router.get("/metrics")
async def get_metrics():
    return metrics_service.get_metrics()
