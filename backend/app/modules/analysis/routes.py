from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def analysis_health():
    return {"module": "analysis", "status": "ok"}
