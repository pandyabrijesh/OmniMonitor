from pydantic import BaseModel


class AlertsBase(BaseModel):
    name: str


class AlertsCreate(AlertsBase):
    pass


class AlertsRead(AlertsBase):
    id: int

    class Config:
        from_attributes = True
