import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { checkToken } from "../api";
import "./Login.css";

function Login() {
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (localStorage.getItem("token")) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const value = token.trim();

    if (!value) {
      setError("Please enter your TMDB API Read Access Token.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await checkToken(value);
      localStorage.setItem("token", value);
      navigate("/dashboard");
    } catch (error) {
      if (error.status === 401) {
        setError("Invalid token. Paste the long API Read Access Token, not the short API Key.");
      } else {
        setError("Something went wrong. Try again later.");
      }
      setLoading(false);
    }
  }

  return (
    <main className="login">
      <form className="login__form" onSubmit={handleSubmit}>
        <h1>Connect to TMDB</h1>
        <p>Log in with your API Read Access Token</p>
        {error && <p className="error" role="alert">{error}</p>}
        <label className="login__label">
          API Read Access Token (JWT)
          <input
            className="login__input"
            type="password"
            autoComplete="off"
            placeholder="eyJhbGciOiJIUzI1NiJ9..."
            value={token}
            onChange={(event) => setToken(event.target.value)}
          />
        </label>
        <button className="button" type="submit" disabled={loading}>
          {loading ? "Checking..." : "Open Dashboard"}
        </button>
      </form>
    </main>
  );
}

export default Login;
