import React, { useState } from "react";

function Negotiation() {
  const [formData, setFormData] = useState({
    borrowerName: "",
    loanAmount: "",
    overdueMonths: "",
    monthlyIncome: "",
    recommendedSettlement: "",
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://127.0.0.1:8000/generate-negotiation",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            borrower_name: formData.borrowerName,
            loan_amount: Number(formData.loanAmount),
            overdue_months: Number(formData.overdueMonths),
            monthly_income: Number(formData.monthlyIncome),
            recommended_settlement: Number(
              formData.recommendedSettlement
            ),
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        alert("Error: " + JSON.stringify(data));
        return;
      }

      setResult(data.letter);
    } catch (error) {
      console.error("Error generating letter:", error);
      alert("Failed to generate negotiation letter");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Negotiation Letter Generator</h1>

      <div>
        <label>Borrower Name</label>
        <br />
        <input
          type="text"
          name="borrowerName"
          value={formData.borrowerName}
          onChange={handleChange}
        />
      </div>

      <br />

      <div>
        <label>Loan Amount</label>
        <br />
        <input
          type="number"
          name="loanAmount"
          value={formData.loanAmount}
          onChange={handleChange}
        />
      </div>

      <br />

      <div>
        <label>Overdue Months</label>
        <br />
        <input
          type="number"
          name="overdueMonths"
          value={formData.overdueMonths}
          onChange={handleChange}
        />
      </div>

      <br />

      <div>
        <label>Monthly Income</label>
        <br />
        <input
          type="number"
          name="monthlyIncome"
          value={formData.monthlyIncome}
          onChange={handleChange}
        />
      </div>

      <br />

      <div>
        <label>Recommended Settlement</label>
        <br />
        <input
          type="number"
          name="recommendedSettlement"
          value={formData.recommendedSettlement}
          onChange={handleChange}
        />
      </div>

      <br />

      <button onClick={handleSubmit}>
        {loading ? "Generating..." : "Generate AI Letter"}
      </button>

      <br />
      <br />

      {result && (
        <div>
          <h2>Generated Negotiation Letter</h2>

          <textarea
            rows="18"
            cols="90"
            value={result}
            readOnly
          />
        </div>
      )}
    </div>
  );
}

export default Negotiation;