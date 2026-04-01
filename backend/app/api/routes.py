"""FastAPI route handlers for Transpara backend."""

from fastapi import APIRouter

from app.schemas import AnalysisResult, HealthResponse, ProductInput
from app.services.analyzer import analyze_product

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok")


@router.post("/analyze", response_model=AnalysisResult)
def analyze(payload: ProductInput) -> AnalysisResult:
    return analyze_product(payload)
