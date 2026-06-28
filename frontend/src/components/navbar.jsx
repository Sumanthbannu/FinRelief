import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <Link to="/">Dashboard</Link><br></br>
      <Link to="/negotiation">Negotiation</Link><br></br>
      <Link to="/settlement">Settlement</Link><br></br>
      <Link to="/login">Login</Link><br>
      </br>
      <Link to="/register">Register</Link>
    </nav>
  );
}

export default Navbar;