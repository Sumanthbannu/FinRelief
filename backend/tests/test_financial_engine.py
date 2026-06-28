from financial_engine import FinancialEngine

result = FinancialEngine.analyze_financial_profile(
    monthly_income=50000,
    monthly_emi=15000,
    total_debt=200000,
    overdue_months=6
)

print(result)