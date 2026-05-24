import { useState, useEffect } from "react";
import Login from "./Login";
import Register from "./Register";
import RoleSelection from "./RoleSelection";
import Interview from "./Interview";

function App() {
  const [token, setToken] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const [role, setRole] = useState("");

  // ✅ LOAD FROM LOCALSTORAGE
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");

    if (savedToken) setToken(savedToken);
    if (savedRole) setRole(savedRole);
  }, []);

  // ✅ LOGIN (NORMAL + GOOGLE)
  const handleLogin = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  // ✅ ROLE SAVE
  const handleRole = (selectedRole) => {
    localStorage.setItem("role", selectedRole);
    setRole(selectedRole);
  };

  // ✅ LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken("");
    setRole("");
  };

  // 🔐 NOT LOGGED IN
  if (!token) {
    return showRegister ? (
      <Register goToLogin={() => setShowRegister(false)} />
    ) : (
      <Login
        setToken={handleLogin}   // 🔥 works for BOTH login types
        goToRegister={() => setShowRegister(true)}
      />
    );
  }

  // 🎯 ROLE SELECTION
  if (!role) {
    return (
      <RoleSelection
        token={token}
        setRole={handleRole}
        logout={handleLogout}
      />
    );
  }

  // 🚀 INTERVIEW PAGE
  return (
    <Interview
      role={role}
      token={token}
      logout={handleLogout}
    />
  );
}

export default App;