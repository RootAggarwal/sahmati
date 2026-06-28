from datetime import datetime
from typing import Any, Dict, List, Optional

from pydantic import BaseModel


class RiskItem(BaseModel):
    title: str
    severity: str
    explanation: str
    clause: str


class AnalyzeRequest(BaseModel):
    contract_text: str
    crop: Optional[str] = None
    market_price: Optional[float] = None


class AnalyzeResponse(BaseModel):
    summary: str
    risk_score: int
    risks: List[RiskItem]
    negotiation_suggestions: List[str]
    price_fairness: Dict[str, Any]


class ContractBase(BaseModel):
    user_id: str
    filename: str
    original_text: Optional[str] = None
    analysis: Optional[Dict[str, Any]] = None


class ContractCreate(ContractBase):
    pass


class ContractUpdate(BaseModel):
    filename: Optional[str] = None
    original_text: Optional[str] = None
    analysis: Optional[Dict[str, Any]] = None


class ContractRead(ContractBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True
