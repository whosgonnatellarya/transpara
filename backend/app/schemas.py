"""Pydantic schemas shared across API endpoints and services."""

from typing import Literal
from pydantic import BaseModel, Field


class ProductInput(BaseModel):
    """Input payload from extension/dashboard describing a product to analyze."""

    title: str = Field(..., min_length=2)
    brand: str = Field(..., min_length=1)
    category: str | None = None
    metadata: dict[str, str] = Field(default_factory=dict)


class Certification(BaseModel):
    name: str
    issuer: str
    status: Literal["verified", "unverified", "unknown"]


class Flag(BaseModel):
    label: str
    detail: str


class AlternativeProduct(BaseModel):
    title: str
    brand: str
    reason: str
    estimated_score: int = Field(..., ge=0, le=100)


class SupplyNode(BaseModel):
    stage: str
    location: str
    confidence: Literal["high", "medium", "low"]


class AnalysisResult(BaseModel):
    product: ProductInput
    sustainability_score: int = Field(..., ge=0, le=100)
    ethics_score: int = Field(..., ge=0, le=100)
    origin_summary: str
    certifications: list[Certification]
    green_flags: list[Flag]
    red_flags: list[Flag]
    greenwashing_risk: Literal["low", "medium", "high"]
    explanation: str
    alternatives: list[AlternativeProduct]
    supply_path: list[SupplyNode]


class HealthResponse(BaseModel):
    status: str
