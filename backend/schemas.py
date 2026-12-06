from pydantic import BaseModel, Field
from datetime import date
from decimal import Decimal
from typing import Optional

class UserCreate(BaseModel):
    email: str
    name: Optional[str] = None
    password: str = Field(..., min_length=8)

class UserResponse(BaseModel):
    id: int
    email: str
    name: Optional[str]
    class Config:
        from_attributes = True

class ExpenseCreate(BaseModel):
    user_id: int
    amount: Decimal = Field(..., gt=0, description='Amount greater than 0')
    description: Optional[str] 
    expense_date: date

class ExpenseResponse(BaseModel):
    id: int
    amount: Decimal
    description: Optional[str]
    expense_date: date
    class Config:
        from_attributes = True

        