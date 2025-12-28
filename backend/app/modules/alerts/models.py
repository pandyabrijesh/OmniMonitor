from sqlalchemy import Column, Integer, String
from app.database import Base


class Alerts(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
