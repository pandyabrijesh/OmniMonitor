from pydantic import BaseModel


class TenantsBase(BaseModel):
    name: str


class TenantsCreate(TenantsBase):
    pass


class TenantsRead(TenantsBase):
    id: int

    class Config:
        from_attributes = True
