import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post("/auth/login", form);
    localStorage.setItem("token", res.data.token);
    navigate("/channels");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>ChatterBox</h1>
        <p>Sign in to your workspace</p>

        <form onSubmit={handleSubmit}>
          <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button type="submit">Login</button>
        </form>

        <p>No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}