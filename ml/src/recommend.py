from pathlib import Path
import joblib


def recommendations(product_id: str, limit: int = 5) -> list[str]:
    model_path = Path(__file__).resolve().parents[1] / "models" / "recommendation_model.joblib"
    if not model_path.exists():
        return []
    model = joblib.load(model_path)
    catalog = model["catalog"]
    ids = catalog["id"].tolist()
    if product_id not in ids:
        return []
    index = ids.index(product_id)
    ranked = sorted(
        enumerate(model["item_vectors"][index]),
        key=lambda pair: pair[1],
        reverse=True,
    )
    return [ids[i] for i, _ in ranked if ids[i] != product_id][:limit]
