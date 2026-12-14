import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  if (isLoggedIn) return <Navigate to={from} replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm)
      return setError("Passwords do not match.");

    const result = signup(form);
    if (!result.ok) return setError(result.error);
    navigate(from, { replace: true });
  };

  return (
    <div className="container section">
      <form className="form-card auth" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        {error && <p className="error">{error}</p>}
        <input name="name" placeholder="Full name"
          value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password"
          value={form.password} onChange={handleChange} required />
        <input name="confirm" type="password" placeholder="Confirm password"
          value={form.confirm} onChange={handleChange} required />
        <button className="btn btn-block" type="submit">Sign Up</button>
        <p className="muted">Already have an account? <Link to="/login" state={location.state}>Login</Link></p>
      </form>
    </div>
  );
}