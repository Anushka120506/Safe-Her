import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login({ onRegister, onPhoneLogin }) {
  const { login, resetPassword } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await login(email.trim(), password);
      setMessage("Login successful!");
    } catch (err) {
      setError(
        err.code === "auth/invalid-credential"
          ? "Incorrect email or password."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    try {
      await resetPassword(email.trim());
      setMessage("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <span className="auth-logo">S</span>
          <span>SafeHer</span>
        </div>

        <p className="auth-eyebrow">YOUR SAFETY, YOUR CONTROL</p>
        <h1>Welcome back</h1>
        <p className="auth-subtitle">
          Sign in to access your personal safety dashboard.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            className="auth-text-button"
            onClick={handleReset}
          >
            Forgot password?
          </button>

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-success">{message}</p>}

          <button
            type="submit"
            className="auth-primary-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="auth-divider">OR</div>

        <button
          type="button"
          className="auth-secondary-button"
          onClick={onPhoneLogin}
        >
          Continue with phone OTP
        </button>

        <p className="auth-footer">
          Don't have an account?{" "}
          <button onClick={onRegister}>Create account</button>
        </p>

        <p className="auth-note">
          Your safety matters. Your information stays protected.
        </p>
      </section>
    </main>
  );
}
