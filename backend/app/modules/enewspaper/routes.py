from fastapi import APIRouter

router = APIRouter()


@router.get("/dashboard")
def get_enewspaper_dashboard():
    return {
        "collections_today": 5,
        "total_hits": 42,
        "top_newspapers": ["Sandesh", "Divya Bhaskar", "Gujarat Samachar"],
    }
