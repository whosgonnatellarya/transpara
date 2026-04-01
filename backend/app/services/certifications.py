"""Certification lookup service (mock-first implementation)."""

from app.data.mock_products import MOCK_PRODUCTS


def get_certifications(product_key: str) -> list[dict[str, str]]:
    """Return known certification records for a product key."""

    item = MOCK_PRODUCTS.get(product_key, {})
    return item.get("certifications", [])
