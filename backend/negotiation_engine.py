class NegotiationEngine:

    @staticmethod
    def generate_negotiation_letter(
        borrower_name,
        loan_amount,
        overdue_months,
        monthly_income,
        recommended_settlement
    ):

        return f"""
Dear Loan Officer,

I am {borrower_name} and I am requesting a settlement for my loan.

Loan Amount: ₹{loan_amount}
Overdue Months: {overdue_months}
Monthly Income: ₹{monthly_income}

Based on my current financial condition, I respectfully request consideration of a settlement amount of ₹{recommended_settlement}.

Thank you for your understanding.

Sincerely,
{borrower_name}
"""