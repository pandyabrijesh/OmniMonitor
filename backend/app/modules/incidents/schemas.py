from pydantic import BaseModel


class IncidentsBase(BaseModel):
    name: str


class IncidentsCreate(IncidentsBase):
    pass


class IncidentsRead(IncidentsBase):
    id: int

    class Config:
        from_attributes = True
