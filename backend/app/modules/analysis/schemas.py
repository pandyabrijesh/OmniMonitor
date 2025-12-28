from pydantic import BaseModel


class AnalysisBase(BaseModel):
    name: str


class AnalysisCreate(AnalysisBase):
    pass


class AnalysisRead(AnalysisBase):
    id: int

    class Config:
        from_attributes = True
