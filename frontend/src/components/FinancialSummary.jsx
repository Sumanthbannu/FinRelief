function FinancialSummary() {

  const data = {
    emiRatio: 35,
    surplus: 25000,
    stress: "Moderate",
    settlement: 120000
  };

  return (

    <div>

      <h3>Financial Summary</h3>

      <p>EMI Ratio: {data.emiRatio}%</p>

      <p>Monthly Surplus: ₹{data.surplus}</p>

      <p>Stress Level: {data.stress}</p>

      <p>Settlement: ₹{data.settlement}</p>

    </div>

  );
}

export default FinancialSummary;