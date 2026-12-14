import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const close = () => setOpen(false);

  const handleLogout = () => {
    logout();
    close();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={close}>Shop<span>Easy</span></Link>

        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          ☰
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" onClick={close}>Home</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>

          {isLoggedIn ? (
            <>
              <span className="user-name">👤 {user.name.split(" ")[0]}</span>
              <button className="link-btn logout" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={close}>Login</NavLink>
              <NavLink to="/signup" onClick={close}>Sign Up</NavLink>
            </>
          )}

          <NavLink to="/cart" className="cart-link" onClick={close}>
            🛒 Cart <span className="badge">{count}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}