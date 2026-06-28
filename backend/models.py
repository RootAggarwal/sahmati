from sqlalchemy import Column, Integer, String, Text, DateTime, func, JSON
from backend.db import Base


class ContractRecord(Base):
    __tablename__ = "contracts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String(128), index=True, nullable=False)
    filename = Column(String(255), nullable=False)
    original_text = Column(Text, nullable=True)
    analysis = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

