import React, { useRef, useState } from "react";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "firebase/auth";

import { auth } from "../firebase/config";

export default function PhoneOTP({ onBack }) {
  const [phone, setPhone] = useState("+91");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const verifierRef = useRef(null);

  const sendOTP = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (!verifierRef.current) {
        verifierRef.current = new RecaptchaVerifier(
          auth,
          "safeher-recaptcha",
          { size: "normal" }
        );
      }

      const result = await signInWithPhoneNumber(
        auth,
        phone.trim(),
        verifierRef.current
      );

      setConfirmation(result);
      setMessage("OTP sent successfully. Check your phone.");
    } catch (err) {
      setError(err.message);

      if (verifierRef.current) {
        verifierRef.current.clear();
        verifierRef.current = null;
      }
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await confirmation.confirm(otp.trim());
      setMessage("Phone verification successful!");
    } catch (err) {
      setError("Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <span className="auth-logo">S</span>
          <span>SafeHer</span>
        </div>

        <p className="auth-eyebrow">PHONE VERIFICATION</p>

        <h1>Verify your phone</h1>

        <p className="auth-subtitle">
          Sign in securely using a one-time password.
        </p>

        {!confirmation ? (
          <form onSubmit={sendOTP}>
            <label htmlFor="phone-number">Phone number</label>

            <input
              id="phone-number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+919876543210"
              required
            />

            <div id="safeher-recaptcha"></div>

            {error && <p className="auth-error">{error}</p>}
            {message && <p className="auth-success">{message}</p>}

            <button
              className="auth-primary-button"
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOTP}>
            <label htmlFor="phone-otp">Enter OTP</label>

            <input
              id="phone-otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
              placeholder="Enter 6-digit OTP"
              required
            />

            {error && <p className="auth-error">{error}</p>}
            {message && <p className="auth-success">{message}</p>}

            <button
              className="auth-primary-button"
              type="submit"
              disabled={loading || otp.length !== 6}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        )}

        <p className="auth-footer">
          <button type="button" onClick={onBack}>
            Back to login
          </button>
        </p>
      </section>
    </main>
  );
}
