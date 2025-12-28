from sqlalchemy.orm import Session
from app.modules.auth import models


def get_or_create_demo_admin(db: Session) -> models.User:
    user = db.query(models.User).filter(models.User.email == "admin@example.com").first()
    if not user:
        user = models.User(email="admin@example.com", full_name="Demo Admin", role="admin")
        db.add(user)
        db.commit()
        db.refresh(user)
    return user
