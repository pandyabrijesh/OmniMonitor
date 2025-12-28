from sqlalchemy import Column, Integer, String
from app.database import Base


class Incidents(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
