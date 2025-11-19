// src/pages/auth/Login.jsx
import React, { useState } from "react";

import { Link, useNavigate } from "react-router-dom";
import LoginBackground from "../../components/auth/LoginBackground";
import { useAuth } from "../../hooks/useAuth";
import { loginAdmin } from "../../services/authService"; // ensure this file exists
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const today = new Date();
  const year = today.getFullYear();

  const validateEmail = (email) => {
    if (!email || !email.trim()) {
      return "Email is required";
    }
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return "Please enter a valid email address";
    }
    if (trimmedEmail.length > 254) {
      return "Email is too long";
    }
    return "";
  };

  const validatePassword = (password) => {
    if (!password) {
      return "Password is required";
    }
    if (password.length < 6) {
      return "Password must be at least 6 characters";
    }
    if (password.length > 128) {
      return "Password is too long";
    }
    return "";
  };

  const validateForm = () => {
    const newErrors = {};
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    
    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(s => ({ ...s, [name]: value.trim() === "" ? "" : value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(s => ({ ...s, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    let error = "";
    
    if (name === "email") {
      error = validateEmail(value);
    } else if (name === "password") {
      error = validatePassword(value);
    }
    
    if (error) {
      setErrors(s => ({ ...s, [name]: error }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) {
      return;
    }
    
    // Trim email before submission
    const trimmedEmail = formData.email.trim();
    
    setIsLoading(true);
    setErrors({}); // Clear previous errors
    
    try {
      // call API - adjust loginAdmin implementation to your backend
      const { user, token } = await loginAdmin(trimmedEmail, formData.password);
      // save to context
      login(user, token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      const errorMessage = err?.response?.data?.message || err?.message || "Invalid email or password";
      setErrors({ submit: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginBackground title="BMP Admin" subtitle="Manage your purohit services">
      <div className="bg-white/80 backdrop-blur-md shadow-xl p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl w-full max-w-[420px] mx-4">
        <h1 className="text-xl md:text-2xl font-bold text-orange-700 text-center mb-1">BMP Admin</h1>
        <p className="text-center text-sm md:text-base text-orange-900 mb-4 md:mb-6">Welcome back — sign in to continue</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 text-sm text-orange-900 font-medium">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-2 rounded-lg border ${errors.email ? "border-red-500" : "border-orange-300"} focus:ring-2 ${errors.email ? "focus:ring-red-500" : "focus:ring-orange-500"} outline-none`}
              placeholder="admin@bmp.com"
              autoComplete="email"
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>

          <div className="relative mb-6">
            <label className="block mb-2 text-sm text-orange-900 font-medium">Password</label>
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              type={showPassword ? "text" : "password"}
              className={`w-full px-4 py-2 rounded-lg border ${errors.password ? "border-red-500" : "border-orange-300"} focus:ring-2 ${errors.password ? "focus:ring-red-500" : "focus:ring-orange-500"} outline-none pr-10`}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            <button type="button" onClick={() => setShowPassword(s => !s)} className="absolute right-3 top-10 text-orange-600">
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
          </div>

          {errors.submit && <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700">{errors.submit}</div>}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2 rounded-lg font-medium text-white ${isLoading ? "opacity-70 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-700"}`}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link to="/forgot-password" className="text-orange-700 hover:underline text-sm">Forgot Password?</Link>
        </div>

        <div className="mt-6 text-center text-sm text-orange-900">
          <p>© {year} BMP - Purohit Booking Platform</p>
        </div>
      </div>
    </LoginBackground>
  );
}
