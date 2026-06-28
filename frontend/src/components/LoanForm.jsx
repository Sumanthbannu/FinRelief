import { useState } from "react";

function LoanForm() {

  const [loan,setLoan] = useState("");
  const [amount,setAmount] = useState("");
  const [emi,setEmi] = useState("");
  const [overdue,setOverdue] = useState("");

  const submitLoan = () => {

    alert("Add Loan API");

  };

  return (

    <div>

      <h3>Add Loan</h3>

      <input
        placeholder="Loan Name"
        onChange={(e)=>setLoan(e.target.value)}
      />

      <input
        placeholder="Amount"
        onChange={(e)=>setAmount(e.target.value)}
      />

      <input
        placeholder="EMI"
        onChange={(e)=>setEmi(e.target.value)}
      />

      <input
        placeholder="Overdue Months"
        onChange={(e)=>setOverdue(e.target.value)}
      />

      <button onClick={submitLoan}>
        Submit
      </button>

    </div>
  );
}

export default LoanForm;