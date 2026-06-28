from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- HOME ----------------
@app.get("/")
def home():
    return {"message": "Welcome to FinRelief AI"}


# ---------------- FINANCIAL ANALYSIS ----------------
class LoanRequest(BaseModel):
    income: float
    emi: float
    total_debt: float
    overdue_months: int


from financial_engine import FinancialEngine

@app.post("/analyze-finance")
def analyze_finance(data: LoanRequest):
    return FinancialEngine.analyze_financial_profile(
        monthly_income=data.income,
        monthly_emi=data.emi,
        total_debt=data.total_debt,
        overdue_months=data.overdue_months
    )


# ---------------- SETTLEMENT PREDICTION ----------------
class SettlementRequest(BaseModel):
    outstanding_amount: float
    overdue_months: int
    monthly_income: float
    monthly_emi: float


from settlement_predictor import SettlementPredictor

@app.post("/predict-settlement")
def predict_settlement(data: SettlementRequest):
    return SettlementPredictor.generate_prediction_report(
        outstanding_amount=data.outstanding_amount,
        overdue_months=data.overdue_months,
        monthly_income=data.monthly_income,
        monthly_emi=data.monthly_emi
    )


# ---------------- NEGOTIATION LETTER ----------------
class NegotiationRequest(BaseModel):
    borrower_name: str
    loan_amount: float
    overdue_months: int
    monthly_income: float
    recommended_settlement: float


from negotiation_engine import NegotiationEngine

@app.post("/generate-negotiation")
def generate_negotiation(data: NegotiationRequest):
    letter = NegotiationEngine.generate_negotiation_letter(
        borrower_name=data.borrower_name,
        loan_amount=data.loan_amount,
        overdue_months=data.overdue_months,
        monthly_income=data.monthly_income,
        recommended_settlement=data.recommended_settlement
    )

    return {"letter": letter}