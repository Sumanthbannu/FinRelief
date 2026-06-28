// import { useState } from "react";

// function Login() {

//   const [email,setEmail] = useState("");
//   const [password,setPassword] = useState("");

//   const login = () => {

//     alert("Login API Call Here");

//   };

//   return (

//     <div>

//       <h2>Login</h2>

//       <input
//         placeholder="Email"
//         onChange={(e)=>setEmail(e.target.value)}
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         onChange={(e)=>setPassword(e.target.value)}
//       />

//       <button onClick={login}>
//         Login
//       </button>

//     </div>
//   );
// }

// export default Login;


import { useEffect, useState } from "react";
import API from "../services/api";

function Login() {

  const [message, setMessage] = useState("");

  useEffect(() => {
    API.get("/")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <h1>{message}</h1>
    </div>
  );
}

export default Login;