from sqlalchemy import Column, Integer, String
from app.database import Base


class Content(Base):
    __tablename__ = "content"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
