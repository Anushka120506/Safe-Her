import React, { useState } from "react";
import { useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Register from "./components/Register";
import PhoneOTP from "./components/PhoneOTP";
import Dashboard from "./Dashboard";

export default function App() {
  const { user, loading, logout } = useAuth();
  const [screen, setScreen] = useState("login");

  if (loading) {
    return (
      <main className="auth-page">
        <div className="auth-card">
          <h2>SafeHer</h2>
          <p>Checking your account...</p>
        </div>
      </main>
    );
  }

  if (user) {
    return (
      <>
        <div className="signed-in-bar">
          <span>
            Signed in as {user.displayName || user.email || user.phoneNumber}
          </span>
          <button onClick={logout}>Sign out</button>
        </div>
        <Dashboard />
      </>
    );
  }

  if (screen === "register") {
    return <Register onLogin={() => setScreen("login")} />;
  }

  if (screen === "phone") {
    return <PhoneOTP onBack={() => setScreen("login")} />;
  }

  return (
    <Login
      onRegister={() => setScreen("register")}
      onPhoneLogin={() => setScreen("phone")}
    />
  );
}
