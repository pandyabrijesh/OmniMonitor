from sqlalchemy import Column, Integer, String
from app.database import Base


class Analysis(Base):
    __tablename__ = "analysis"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
