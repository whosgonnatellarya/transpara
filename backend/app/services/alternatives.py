"""Alternative recommendation service using mock inventory."""

from app.data.mock_products import MOCK_ALTERNATIVES


def get_alternatives(product_key: str) -> list[dict[str, str | int]]:
    """Return alternative products for a given product key."""

    return MOCK_ALTERNATIVES.get(product_key, [])
