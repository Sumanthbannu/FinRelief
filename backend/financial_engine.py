# financial_engine.py

class FinancialEngine:

    @staticmethod
    def calculate_emi_ratio(monthly_emi, monthly_income):
        """
        EMI Ratio = (Monthly EMI / Monthly Income) * 100
        """
        if monthly_income <= 0:
            return 0

        return round((monthly_emi / monthly_income) * 100, 2)

    @staticmethod
    def calculate_monthly_surplus(monthly_income, monthly_emi):
        """
        Monthly Surplus = Income - EMI
        """
        return round(monthly_income - monthly_emi, 2)

    @staticmethod
    def calculate_debt_to_income(total_debt, monthly_income):
        """
        Debt to Income Ratio
        """
        if monthly_income <= 0:
            return 0

        return round((total_debt / (monthly_income * 12)) * 100, 2)

    @staticmethod
    def get_debt_stress_level(emi_ratio):
        """
        Determine debt stress level
        """
        if emi_ratio < 30:
            return "Low"

        elif emi_ratio < 50:
            return "Moderate"

        else:
            return "High"

    @staticmethod
    def calculate_financial_health_score(emi_ratio):
        """
        Financial Health Score out of 100
        """
        score = max(0, 100 - emi_ratio)
        return round(score, 2)

    @staticmethod
    def recommend_settlement(outstanding_amount, overdue_months):
        """
        Settlement recommendation based on overdue duration
        """

        if overdue_months >= 12:
            percentage = 50

        elif overdue_months >= 6:
            percentage = 60

        else:
            percentage = 80

        settlement_amount = outstanding_amount * (percentage / 100)

        return {
            "settlement_percentage": percentage,
            "recommended_settlement": round(settlement_amount, 2)
        }

    @staticmethod
    def analyze_financial_profile(
        monthly_income,
        monthly_emi,
        total_debt,
        overdue_months
    ):
        """
        Complete Financial Analysis
        """

        emi_ratio = FinancialEngine.calculate_emi_ratio(
            monthly_emi,
            monthly_income
        )

        surplus = FinancialEngine.calculate_monthly_surplus(
            monthly_income,
            monthly_emi
        )

        debt_income_ratio = FinancialEngine.calculate_debt_to_income(
            total_debt,
            monthly_income
        )

        stress_level = FinancialEngine.get_debt_stress_level(
            emi_ratio
        )

        health_score = FinancialEngine.calculate_financial_health_score(
            emi_ratio
        )

        settlement = FinancialEngine.recommend_settlement(
            total_debt,
            overdue_months
        )

        return {
            "monthly_income": monthly_income,
            "monthly_emi": monthly_emi,
            "total_debt": total_debt,
            "emi_ratio": emi_ratio,
            "monthly_surplus": surplus,
            "debt_to_income_ratio": debt_income_ratio,
            "debt_stress_level": stress_level,
            "financial_health_score": health_score,
            "recommended_settlement": settlement["recommended_settlement"],
            "settlement_percentage": settlement["settlement_percentage"]
        }