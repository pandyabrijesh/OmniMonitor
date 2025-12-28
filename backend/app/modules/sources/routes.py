from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def sources_health():
    return {"module": "sources", "status": "ok"}
