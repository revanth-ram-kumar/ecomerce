import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/"; // where to go after login

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  // Already logged in? No need to see this page
  if (isLoggedIn) return <Navigate to={from} replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(form);
    if (!result.ok) return setError(result.error);
    navigate(from, { replace: true });
  };

  return (
    <div className="container section">
      <form className="form-card auth" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        {location.state?.from && (
          <p className="info">{location.state.message}</p>
        )}
        {error && <p className="error">{error}</p>}
        <input name="email" type="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password"
          value={form.password} onChange={handleChange} required />
        <button className="btn btn-block" type="submit">Login</button>
        <p className="muted">New here? <Link to="/signup" state={location.state}>Create an account</Link></p>
      </form>
    </div>
  );
}