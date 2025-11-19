// 404 Not Found page
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function NotFound() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // Auto-redirect after 3 seconds
    const timer = setTimeout(() => {
      navigate(user ? "/dashboard" : "/login", { replace: true });
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate, user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-orange-600 mb-4">404</h1>
        <p className="text-xl text-orange-800 mb-2">Page not found</p>
        <p className="text-sm text-orange-700 mb-6">
          The page you're looking for doesn't exist.
        </p>
        <button
          onClick={() => navigate(user ? "/dashboard" : "/login", { replace: true })}
          className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          Go to {user ? "Dashboard" : "Login"}
        </button>
        <p className="text-xs text-orange-600 mt-4">
          Redirecting automatically in 3 seconds...
        </p>
      </div>
    </div>
  );
}

