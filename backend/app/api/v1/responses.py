from typing import Any, Dict
from pydantic import BaseModel


class ApiResponse(BaseModel):
    success: bool = True
    data: Any | None = None
    message: str | None = None

    @classmethod
    def ok(cls, data: Any = None, message: str | None = None) -> "ApiResponse":
        return cls(success=True, data=data, message=message)
