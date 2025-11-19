// src/pages/auth/ForgotPassword.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import LoginBackground from "../../components/auth/LoginBackground";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (emailValue) => {
    if (!emailValue || !emailValue.trim()) {
      return "Email is required";
    }
    const trimmedEmail = emailValue.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return "Please enter a valid email address";
    }
    if (trimmedEmail.length > 254) {
      return "Email is too long";
    }
    return "";
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    // Clear error when user starts typing
    if (errors.email) {
      setErrors({});
    }
    // Clear status messages when user starts typing
    if (status) {
      setStatus(null);
    }
  };

  const handleBlur = () => {
    const error = validateEmail(email);
    if (error) {
      setErrors({ email: error });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate email before submission
    const emailError = validateEmail(email);
    if (emailError) {
      setErrors({ email: emailError });
      return;
    }
    
    setIsLoading(true);
    setErrors({});
    setStatus("sending");
    
    try {
      // call your forgot password API here
      // await api.post('/admin/forgot-password', { email: email.trim() })
      await new Promise(r => setTimeout(r, 900)); // simulate
      setStatus("sent");
    } catch (err) {
      console.error(err);
      const errorMessage = err?.response?.data?.message || err?.message || "Failed to send reset link. Please try again later.";
      setStatus("error");
      setErrors({ submit: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginBackground title="Reset Password" subtitle="We'll send a reset link to your email">
      <div className="bg-white/80 backdrop-blur-md shadow-xl p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl w-full max-w-[420px] mx-4">
        <h2 className="text-lg md:text-xl font-semibold text-orange-700 mb-2">Forgot Password</h2>
        <p className="text-xs md:text-sm text-orange-900 mb-4 md:mb-6">Enter your admin email and we'll send a reset link.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 text-sm text-orange-900 font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-2 rounded-lg border ${errors.email ? "border-red-500" : "border-orange-300"} focus:ring-2 ${errors.email ? "focus:ring-red-500" : "focus:ring-orange-500"} outline-none`}
              placeholder="admin@bmp.com"
              autoComplete="email"
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>

          {errors.submit && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {errors.submit}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2 rounded-lg font-medium text-white ${isLoading ? "opacity-70 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-700"}`}
          >
            {isLoading ? "Sending..." : "Send reset link"}
          </button>
        </form>

        {status === "sent" && (
          <div className="mt-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
            Reset link sent successfully! Please check your email inbox (and spam folder) for instructions.
          </div>
        )}

        <div className="mt-4 text-sm text-orange-900">
          <Link to="/login" className="text-orange-700 hover:underline">Back to Login</Link>
        </div>
      </div>
    </LoginBackground>
  );
}
