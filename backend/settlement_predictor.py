# settlement_predictor.py

class SettlementPredictor:

    @staticmethod
    def predict_settlement(
        outstanding_amount,
        overdue_months,
        monthly_income,
        monthly_emi
    ):
        """
        Predict settlement amount based on:
        - Outstanding amount
        - Overdue duration
        - EMI burden
        - Income
        """

        # EMI Ratio
        emi_ratio = (
            (monthly_emi / monthly_income) * 100
            if monthly_income > 0
            else 100
        )

        # Settlement percentage logic

        if overdue_months >= 12:
            settlement_percentage = 50

        elif overdue_months >= 6:
            settlement_percentage = 60

        elif emi_ratio > 50:
            settlement_percentage = 65

        elif emi_ratio > 35:
            settlement_percentage = 75

        else:
            settlement_percentage = 85

        settlement_amount = (
            outstanding_amount * settlement_percentage / 100
        )

        savings_amount = (
            outstanding_amount - settlement_amount
        )

        return {
            "outstanding_amount": outstanding_amount,
            "settlement_percentage": settlement_percentage,
            "predicted_settlement_amount": round(
                settlement_amount, 2
            ),
            "estimated_savings": round(
                savings_amount, 2
            )
        }

    @staticmethod
    def settlement_category(settlement_percentage):
        """
        Settlement quality category
        """

        if settlement_percentage <= 50:
            return "Excellent Settlement"

        elif settlement_percentage <= 65:
            return "Good Settlement"

        elif settlement_percentage <= 80:
            return "Average Settlement"

        return "Low Settlement Benefit"

    @staticmethod
    def generate_prediction_report(
        outstanding_amount,
        overdue_months,
        monthly_income,
        monthly_emi
    ):

        prediction = SettlementPredictor.predict_settlement(
            outstanding_amount,
            overdue_months,
            monthly_income,
            monthly_emi
        )

        category = SettlementPredictor.settlement_category(
            prediction["settlement_percentage"]
        )

        prediction["category"] = category

        return prediction