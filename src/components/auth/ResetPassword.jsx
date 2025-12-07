// src/components/auth/ResetPassword.jsx
import React, { useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

const ResetPassword = () => {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    const res = await axios.post(`http://localhost:7275/api/auth/reset-password?token=${token}&newPassword=${newPassword}`);
    setMsg(res.data);
  };

  return (
    <div className="container mt-5 col-md-5">
      <h3>Reset Password</h3>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={handleReset}>
        <input type="password" className="form-control mb-3" placeholder="New Password" onChange={(e) => setNewPassword(e.target.value)} required />
        <button className="btn btn-success">Reset</button>
      </form>
    </div>
  );
};

export default ResetPassword;
