"""Heuristic detector for possible greenwashing claims."""

SUSPICIOUS_TERMS = {
    "eco-friendly",
    "all natural",
    "green",
    "planet-safe",
    "clean",
    "guilt-free",
}

EVIDENCE_TERMS = {
    "certified",
    "audited",
    "traceable",
    "lca",
    "fairtrade",
    "organic",
}


def detect_greenwashing_risk(text_blobs: list[str]) -> tuple[str, list[dict[str, str]], list[dict[str, str]]]:
    """Return risk level plus green/red flags from a list of marketing strings."""

    joined = " ".join(t.lower() for t in text_blobs)
    red_flags: list[dict[str, str]] = []
    green_flags: list[dict[str, str]] = []

    for term in SUSPICIOUS_TERMS:
        if term in joined:
            red_flags.append(
                {
                    "label": f"Vague claim: {term}",
                    "detail": "The claim is broad and may lack measurable evidence.",
                }
            )

    for term in EVIDENCE_TERMS:
        if term in joined:
            green_flags.append(
                {
                    "label": f"Evidence term: {term}",
                    "detail": "Mentions verifiable language often tied to substantiated claims.",
                }
            )

    risk_score = len(red_flags) - len(green_flags)
    if risk_score >= 2:
        risk = "high"
    elif risk_score == 1:
        risk = "medium"
    else:
        risk = "low"

    return risk, green_flags, red_flags
