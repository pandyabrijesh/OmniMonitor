from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def incidents_health():
    return {"module": "incidents", "status": "ok"}
