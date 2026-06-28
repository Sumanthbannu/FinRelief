import { useState } from "react";
import API from "../services/api";



function Dashboard() {

  const [income, setIncome] = useState("");
  const [emi, setEmi] = useState("");
  const [totalDebt, setTotalDebt] = useState("");
  const [overdueMonths, setOverdueMonths] = useState("");

  const [result, setResult] = useState(null);

  const analyzeFinance = async () => {
    try {

      const response = await API.post("/analyze-finance", {
        income: Number(income),
        emi: Number(emi),
        total_debt: Number(totalDebt),
        overdue_months: Number(overdueMonths)
      });

      setResult(response.data);

    } catch (error) {
      console.error(error);
      alert("Failed to analyze finance");
    }
  };

  return (
    <div>

      <h1>Financial Analysis Dashboard</h1>

      <input
        type="number"
        placeholder="Monthly Income"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Monthly EMI"
        value={emi}
        onChange={(e) => setEmi(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Total Debt"
        value={totalDebt}
        onChange={(e) => setTotalDebt(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Overdue Months"
        value={overdueMonths}
        onChange={(e) => setOverdueMonths(e.target.value)}
      />

      <br /><br />

      <button onClick={analyzeFinance}>
        Analyze Finance
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Results</h3>

          <p>EMI Ratio: {result.emi_ratio}%</p>

          <p>Monthly Surplus: ₹{result.monthly_surplus}</p>

          <p>Debt Stress: {result.debt_stress}</p>
        </div>
      )}

    </div>
  );
}

export default Dashboard;

