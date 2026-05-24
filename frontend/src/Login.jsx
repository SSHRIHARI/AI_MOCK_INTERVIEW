import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

function Login({ setToken, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (email) => {
    return email.includes("@") && email.includes(".com");
  };

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    return regex.test(password);
  };

  // 🔐 NORMAL LOGIN
  const login = async () => {
    setError("");

    if (!validateEmail(email)) {
      setError("Invalid email");
      return;
    }

    if (!validatePassword(password)) {
      setError("Password must be strong");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.text();

      if (res.ok) {
        setToken(data);
      } else {
        setError(data); // ✅ show backend message
      }
    } catch (err) {
      setError("Server not reachable");
    }
  };

  // 🔥 GOOGLE LOGIN
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          token: credentialResponse.credential
        })
      });

      const token = await res.text();

      if (res.ok) {
        setToken(token);
      } else {
        setError("Google login failed");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <input
          style={styles.input}
          type="text"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD FIELD */}
        <div style={styles.passwordWrapper}>
          <input
            style={styles.input}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            style={styles.eyeButton}
            onClick={() => setShowPassword(!showPassword)}
            type="button"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <button style={styles.button} onClick={login}>
          Login
        </button>

        {/* 🔥 GOOGLE LOGIN BUTTON */}
        <div style={{ marginTop: "15px", display: "flex", justifyContent: "center" }}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("Google login failed")}
          />
        </div>

        <p style={styles.switch} onClick={goToRegister}>
          Don't have an account? Register
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a"
  },
  card: {
    background: "#1e293b",
    padding: "30px",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0px 0px 25px rgba(0,0,0,0.6)"
  },
  title: {
    color: "white",
    textAlign: "center",
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "none"
  },
  passwordWrapper: {
    position: "relative"
  },
  eyeButton: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "transparent",
    border: "none",
    color: "#3b82f6",
    cursor: "pointer",
    fontSize: "12px"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px"
  },
  error: {
    color: "red",
    fontSize: "12px",
    textAlign: "center"
  },
  switch: {
    color: "#38bdf8",
    marginTop: "15px",
    cursor: "pointer",
    fontSize: "13px",
    textAlign: "center"
  }
};

export default Login;