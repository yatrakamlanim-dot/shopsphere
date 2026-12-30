"""Train and persist a simple ShopSphere recommendation baseline."""
from pathlib import Path
import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def load_catalog(path: Path) -> pd.DataFrame:
    if path.exists():
        return pd.read_csv(path)
    return pd.DataFrame([
        {"id": "p-001", "name": "Wireless Headphones", "category": "Electronics", "description": "Noise-cancelling everyday headphones"},
        {"id": "p-002", "name": "Smart Watch", "category": "Electronics", "description": "Fitness and notification smartwatch"},
        {"id": "p-003", "name": "Running Shoes", "category": "Fashion", "description": "Lightweight cushioned trainers"},
        {"id": "p-004", "name": "Ceramic Mug", "category": "Home", "description": "Hand-finished 350 ml mug"},
    ])


def train(catalog_path: Path, model_dir: Path) -> None:
    catalog = load_catalog(catalog_path)
    catalog["text"] = catalog["name"].fillna("") + " " + catalog["category"].fillna("") + " " + catalog["description"].fillna("")
    vectorizer = TfidfVectorizer(stop_words="english")
    matrix = vectorizer.fit_transform(catalog["text"])
    model_dir.mkdir(parents=True, exist_ok=True)
    joblib.dump({
        "catalog": catalog,
        "vectorizer": vectorizer,
        "item_vectors": cosine_similarity(matrix),
    }, model_dir / "recommendation_model.joblib")


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    train(root / "data" / "catalog.csv", root / "models")
