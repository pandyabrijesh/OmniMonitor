from fastapi import APIRouter

router = APIRouter()


@router.get("/dashboard")
def get_electronic_media_dashboard():
    return {
        "total_mentions": 124500,
        "social_reach": 4200000,
        "critical_alerts": 14,
        "total_articles": 856,
        "media_volume_trends": [2000, 2500, 10000, 4000, 5000, 5500, 6000],
        "top_sources": {
            "YouTube": 78,
            "Twitter/X": 64,
            "Online News": 45,
            "LinkedIn": 32,
        },
    }
