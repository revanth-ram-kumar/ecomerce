import { createContext, useContext, useState } from "react";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

const USERS_KEY = "shop_users";
const SESSION_KEY = "shop_session";

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

export function AuthProvider({ children }) {
  // Restore the logged-in user after a page refresh
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem(SESSION_KEY) || "null")
  );

  const startSession = (u) => {
    const session = { name: u.name, email: u.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
  };

  const signup = ({ name, email, password }) => {
    const users = getUsers();
    if (users.some((u) => u.email === email.toLowerCase()))
      return { ok: false, error: "An account with this email already exists." };

    const newUser = { name, email: email.toLowerCase(), password };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    startSession(newUser); // log in automatically after signup
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const found = getUsers().find(
      (u) => u.email === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: "Invalid email or password." };
    startSession(found);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}