from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def alerts_health():
    return {"module": "alerts", "status": "ok"}
