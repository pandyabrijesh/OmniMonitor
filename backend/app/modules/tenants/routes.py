from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def tenants_health():
    return {"module": "tenants", "status": "ok"}
