from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def content_health():
    return {"module": "content", "status": "ok"}
