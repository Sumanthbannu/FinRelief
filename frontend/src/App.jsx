


// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Settlement from "./pages/Settlement";
// import Negotiation from "./pages/Negotiation";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         <Route path="/" element={<Login />} />

//         <Route path="/register" element={<Register />} />

//         <Route path="/dashboard" element={<Dashboard />} />

//         <Route path="/settlement" element={<Settlement />} />

//         <Route path="/negotiation" element={<Negotiation />} />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Negotiation from "./pages/Negotiation";
import Settlement from "./pages/Settlement";


import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/negotiation" element={<Negotiation />} />
        <Route path="/settlement" element={<Settlement />} />
      </Routes>
    </>
  );
}



export default App;