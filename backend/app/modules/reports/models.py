from sqlalchemy import Column, Integer, String
from app.database import Base


class Reports(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
