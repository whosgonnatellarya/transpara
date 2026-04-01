from app.services.greenwashing import detect_greenwashing_risk


def test_detect_greenwashing_high_risk():
    risk, _, red = detect_greenwashing_risk(["eco-friendly", "all natural", "planet-safe"])
    assert risk == "high"
    assert len(red) >= 2


def test_detect_greenwashing_low_risk_with_evidence():
    risk, green, _ = detect_greenwashing_risk(["certified traceable fairtrade organic"])
    assert risk == "low"
    assert len(green) >= 2


def test_detect_greenwashing_medium_risk_mix():
    risk, _, _ = detect_greenwashing_risk(["eco-friendly", "certified"])
    assert risk in {"low", "medium"}
