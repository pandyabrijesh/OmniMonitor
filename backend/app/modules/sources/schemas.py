from pydantic import BaseModel


class SourcesBase(BaseModel):
    name: str


class SourcesCreate(SourcesBase):
    pass


class SourcesRead(SourcesBase):
    id: int

    class Config:
        from_attributes = True
