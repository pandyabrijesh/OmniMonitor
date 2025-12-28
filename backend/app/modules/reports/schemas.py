from pydantic import BaseModel


class ReportsBase(BaseModel):
    name: str


class ReportsCreate(ReportsBase):
    pass


class ReportsRead(ReportsBase):
    id: int

    class Config:
        from_attributes = True
