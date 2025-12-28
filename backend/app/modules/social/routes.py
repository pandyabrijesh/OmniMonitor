from fastapi import APIRouter

router = APIRouter()


@router.get("/dashboard")
def get_social_dashboard():
    return {
        "total_posts": 1234,
        "total_incidents": 37,
        "platform_breakdown": {
            "twitter_x": 60,
            "facebook": 25,
            "instagram": 15,
        },
    }
