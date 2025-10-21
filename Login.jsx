import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div>
      <h3>Login to your account</h3>
      <button onClick={() => navigate("/home")}>Login</button>
    </div>
  );
}

export default Login;
