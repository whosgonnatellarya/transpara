"""Mock data source for product sustainability analysis.

Replace this module with provider adapters for real-world APIs later.
"""

MOCK_PRODUCTS = {
    "coca-cola can": {
        "origin": "Sugar (Brazil), aluminum (global commodity), bottling varies by region",
        "certifications": [],
        "score": 35,
        "ethics": 45,
        "keywords": ["recyclable", "refreshing", "natural flavor"],
        "supply_path": [
            {"stage": "Sugar sourcing", "location": "Brazil", "confidence": "medium"},
            {"stage": "Aluminum production", "location": "Global", "confidence": "low"},
            {"stage": "Bottling", "location": "Regional facility", "confidence": "medium"},
        ],
    },
    "nike shoes": {
        "origin": "Cotton and synthetic textiles sourced globally, assembly in Southeast Asia",
        "certifications": [
            {"name": "Better Cotton", "issuer": "Better Cotton Initiative", "status": "verified"}
        ],
        "score": 58,
        "ethics": 62,
        "keywords": ["move to zero", "sustainable materials", "innovation"],
        "supply_path": [
            {"stage": "Raw textiles", "location": "India / China", "confidence": "medium"},
            {"stage": "Assembly", "location": "Vietnam / Indonesia", "confidence": "medium"},
            {"stage": "Distribution", "location": "Global", "confidence": "high"},
        ],
    },
    "patagonia fleece": {
        "origin": "Recycled polyester with audited manufacturing partners",
        "certifications": [
            {"name": "Fair Trade Certified", "issuer": "Fair Trade USA", "status": "verified"},
            {"name": "bluesign", "issuer": "bluesign technologies", "status": "verified"},
        ],
        "score": 84,
        "ethics": 88,
        "keywords": ["recycled", "traceable", "repair"],
        "supply_path": [
            {"stage": "Recycled feedstock", "location": "Taiwan", "confidence": "high"},
            {"stage": "Textile processing", "location": "Thailand", "confidence": "medium"},
            {"stage": "Final assembly", "location": "Sri Lanka", "confidence": "medium"},
        ],
    },
}

MOCK_ALTERNATIVES = {
    "coca-cola can": [
        {
            "title": "Fairtrade Organic Cola",
            "brand": "Ubuntu Drinks",
            "reason": "Fairtrade sugar sourcing and smaller supply footprint",
            "estimated_score": 71,
        },
        {
            "title": "Refillable Sparkling Drink",
            "brand": "Local Co-op",
            "reason": "Reusable bottle system lowers packaging impact",
            "estimated_score": 78,
        },
    ],
    "nike shoes": [
        {
            "title": "Veja Campo",
            "brand": "Veja",
            "reason": "Transparent sourcing and fair labor disclosures",
            "estimated_score": 82,
        },
        {
            "title": "Allbirds Tree Runners",
            "brand": "Allbirds",
            "reason": "Lower-carbon materials and public lifecycle reports",
            "estimated_score": 79,
        },
    ],
}
