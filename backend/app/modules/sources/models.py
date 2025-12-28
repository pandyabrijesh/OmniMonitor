from sqlalchemy import Column, Integer, String
from app.database import Base


class Sources(Base):
    __tablename__ = "sources"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
