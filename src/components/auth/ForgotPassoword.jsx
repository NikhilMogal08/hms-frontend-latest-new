// src/components/auth/ForgotPassword.jsx
import React, { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post(`http://localhost:7275/api/auth/forgot-password?email=${email}`);
    setMsg(res.data || "Email not found");
  };

  return (
    <div className="container mt-5 col-md-5">
      <h3>Forgot Password</h3>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-3" type="email" required onChange={(e) => setEmail(e.target.value)} placeholder="Enter registered email" />
        <button className="btn btn-primary" type="submit">Send Reset Link</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
