from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_db
from app.modules.auth import service, schemas

router = APIRouter()


@router.get("/me", response_model=schemas.UserRead)
def get_current_user(db: Session = Depends(get_db)):
    # Placeholder: real auth will use JWT
    user = service.get_or_create_demo_admin(db)
    return user
