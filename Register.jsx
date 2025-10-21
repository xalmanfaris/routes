import React from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div>
      <h3>Register your account</h3>
      <button onClick={() => navigate("/login")}>Register</button>
    </div>
  );
}

export default Register;
