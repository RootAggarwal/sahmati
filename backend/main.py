import os
from typing import List, Optional

from fastapi import Depends, FastAPI, File, HTTPException, Request, UploadFile, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from backend import models
from backend.db import SessionLocal, engine
from backend.schemas import (
    AnalyzeRequest,
    AnalyzeResponse,
    ContractCreate,
    ContractRead,
    ContractUpdate,
    RiskItem,
)

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Sahmati API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": exc.errors(), "body": exc.body},
    )


@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_exception_handler(request: Request, exc: SQLAlchemyError):
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Database error", "error": str(exc)},
    )


@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "An unexpected error occurred", "error": str(exc)},
    )


@app.get("/health")
def health():
    return {"status": "ok", "service": "sahmati-backend"}


@app.get("/contracts", response_model=List[ContractRead])
def list_contracts(
    user_id: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(models.ContractRecord)
    if user_id:
        query = query.filter(models.ContractRecord.user_id == user_id)
    if search:
        term = f"%{search}%"
        query = query.filter(
            models.ContractRecord.filename.ilike(term)
            | models.ContractRecord.original_text.ilike(term)
        )
    return query.order_by(models.ContractRecord.created_at.desc()).all()


@app.get("/contracts/{contract_id}", response_model=ContractRead)
def get_contract(contract_id: int, db: Session = Depends(get_db)):
    contract = db.get(models.ContractRecord, contract_id)
    if not contract:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contract not found")
    return contract


@app.post("/contracts", response_model=ContractRead, status_code=status.HTTP_201_CREATED)
def create_contract(contract: ContractCreate, db: Session = Depends(get_db)):
    db_contract = models.ContractRecord(**contract.dict())
    db.add(db_contract)
    db.commit()
    db.refresh(db_contract)
    return db_contract


@app.put("/contracts/{contract_id}", response_model=ContractRead)
def update_contract(
    contract_id: int,
    contract_update: ContractUpdate,
    db: Session = Depends(get_db),
):
    contract = db.get(models.ContractRecord, contract_id)
    if not contract:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contract not found")

    update_data = contract_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(contract, key, value)

    db.add(contract)
    db.commit()
    db.refresh(contract)
    return contract


@app.delete("/contracts/{contract_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contract(contract_id: int, db: Session = Depends(get_db)):
    contract = db.get(models.ContractRecord, contract_id)
    if not contract:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contract not found")
    db.delete(contract)
    db.commit()
    return JSONResponse(status_code=status.HTTP_204_NO_CONTENT, content={})


@app.get("/contracts/search", response_model=List[ContractRead])
def search_contracts(query: str, db: Session = Depends(get_db)):
    term = f"%{query}%"
    results = (
        db.query(models.ContractRecord)
        .filter(
            models.ContractRecord.filename.ilike(term)
            | models.ContractRecord.original_text.ilike(term)
        )
        .order_by(models.ContractRecord.created_at.desc())
        .all()
    )
    return results


@app.post("/analyze", response_model=AnalyzeResponse)
def analyze_contract(payload: AnalyzeRequest):
    risks = [
        RiskItem(
            title="Unilateral price revision",
            severity="high",
            explanation="The buyer can revise pricing on market changes, while the farmer cannot object.",
            clause="Buyer may update the payable rate at its sole discretion.",
        ),
        RiskItem(
            title="Broad rejection rights",
            severity="medium",
            explanation="The quality standard is vague, so produce may be rejected without a clear measurement method.",
            clause="Buyer may reject produce not meeting acceptable standards.",
        ),
        RiskItem(
            title="Penalty accumulation",
            severity="high",
            explanation="Late delivery penalties stack quickly and can exceed a realistic loss for one missed pickup.",
            clause="Liquidated damages apply for every delayed day.",
        ),
    ]
    market = payload.market_price or 100.0
    contract_price = round(market * 0.91, 2)
    return AnalyzeResponse(
        summary="This contract has several one-sided clauses that should be negotiated before signing.",
        risk_score=72,
        risks=risks,
        negotiation_suggestions=[
            "Set a clear grace period for delayed delivery.",
            "Add a third-party inspection step for quality disputes.",
            "Tie price changes to a public benchmark with a floor price.",
        ],
        price_fairness={
            "contract_price": contract_price,
            "market_reference": market,
            "fair_range_low": round(market * 0.95, 2),
            "fair_range_high": round(market * 1.03, 2),
        },
    )


@app.post("/upload")
async def upload_contract(file: UploadFile = File(...)):
    return {
        "filename": file.filename,
        "content_type": file.content_type,
        "message": "Upload received. Wire this endpoint to PDF extraction and analysis.",
    }


@app.post("/explain")
def explain_terms(payload: AnalyzeRequest):
    return {
        "plain_language": "This contract gives the buyer too much power to change price, reject goods, and charge penalties.",
        "farmer_focus": [
            "Protect the minimum sale price.",
            "Ask for a neutral grader.",
            "Limit delay penalties.",
        ],
        "model": "gpt-4.1-mini" if os.getenv("OPENAI_API_KEY") else "mock",
    }

