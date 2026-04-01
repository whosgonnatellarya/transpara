from app.schemas import ProductInput
from app.services.analyzer import analyze_product


def test_analyzer_known_product_scores():
    result = analyze_product(ProductInput(title="Nike Shoes", brand="Nike"))
    assert result.sustainability_score > 0
    assert result.origin_summary


def test_analyzer_unknown_product_defaults():
    result = analyze_product(ProductInput(title="Unknown Item", brand="Unknown"))
    assert result.sustainability_score == 50
    assert result.greenwashing_risk in {"low", "medium", "high"}


def test_analyzer_returns_alternatives_for_known_product():
    result = analyze_product(ProductInput(title="Coca-Cola Can", brand="Coca-Cola"))
    assert len(result.alternatives) >= 1
