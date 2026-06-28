import { useState } from "react";
import API from "../services/api";

function Settlement() {

  const [amount, setAmount] = useState("");
  const [months, setMonths] = useState("");

  const [result, setResult] = useState(null);

  const predictSettlement = async () => {

    const response = await API.post(
      "/predict-settlement",
      {
        outstanding_amount: Number(amount),
    overdue_months: Number(months),
    monthly_income: Number(income),
    monthly_emi: Number(emi)
      }
    );

    setResult(response.data);
  };

  return (
    <div>

      <h1>Settlement Predictor</h1>

      <input
        type="number"
        placeholder="Outstanding Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Overdue Months"
        value={months}
        onChange={(e) => setMonths(e.target.value)}
      />

      <br /><br />

      <button onClick={predictSettlement}>
        Predict Settlement
      </button>

      {result && (
        <div>

          <h3>Prediction Result</h3>

          <p>
            Outstanding Amount:
            ₹{result.outstanding_amount}
          </p>

          <p>
            Settlement Percentage:
            {result.settlement_percentage}%
          </p>

          <p>
            Recommended Settlement:
            ₹{result.recommended_settlement}
          </p>

          <p>
            Estimated Savings:
            ₹{result.estimated_savings}
          </p>

        </div>
      )}

    </div>
  );
}

export default Settlement;