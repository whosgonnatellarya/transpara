"""Top-level analysis orchestration service."""

from app.data.mock_products import MOCK_PRODUCTS
from app.schemas import AnalysisResult, ProductInput
from app.services.alternatives import get_alternatives
from app.services.certifications import get_certifications
from app.services.greenwashing import detect_greenwashing_risk


def normalize_product_key(title: str) -> str:
    return title.strip().lower()


def analyze_product(product: ProductInput) -> AnalysisResult:
    """Analyze a product and return transparency insights.

    This function orchestrates the current mock services and provides a stable
    contract for future API-backed implementations.
    """

    product_key = normalize_product_key(product.title)
    data = MOCK_PRODUCTS.get(product_key, {})

    baseline_score = int(data.get("score", 50))
    ethics_score = int(data.get("ethics", baseline_score))
    origin = data.get("origin", "Origin data unavailable")

    signals = [product.title, product.brand, *(data.get("keywords", []))]
    risk, green_flags, red_flags = detect_greenwashing_risk(signals)

    if risk == "high":
        baseline_score = max(0, baseline_score - 12)
    elif risk == "medium":
        baseline_score = max(0, baseline_score - 6)

    certs = get_certifications(product_key)
    alternatives = get_alternatives(product_key)

    explanation = (
        "This score blends mocked sustainability and ethics indicators, "
        "marketing-claim heuristics, and available certifications."
    )

    return AnalysisResult(
        product=product,
        sustainability_score=baseline_score,
        ethics_score=ethics_score,
        origin_summary=origin,
        certifications=certs,
        green_flags=green_flags,
        red_flags=red_flags,
        greenwashing_risk=risk,
        explanation=explanation,
        alternatives=alternatives,
        supply_path=data.get("supply_path", []),
    )
