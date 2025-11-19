// LoginBackground component
import React from "react";

const LoginBackground = ({ children, title, subtitle }) => {
  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-600 via-orange-500 to-yellow-500">
      <div className="absolute inset-0 opacity-10" aria-hidden>
        {/* optional large mandala svg or decorative shape — leave empty or add image */}
      </div>

      <div className="w-full max-w-6xl p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">
          {/* Left decorative panel */}
          <div className="hidden md:flex flex-col gap-4 md:gap-6 items-start justify-center text-white">
            <h1 className="text-3xl md:text-4xl font-extrabold drop-shadow-lg">{title}</h1>
            {subtitle && <p className="text-base md:text-lg max-w-sm">{subtitle}</p>}

            <div className="mt-6 w-full">
              <div className="bg-white/10 p-6 rounded-2xl shadow-inner">
                <h3 className="font-semibold mb-2">Why BMP Admin?</h3>
                <ul className="text-sm space-y-1">
                  <li>• Manage bookings & payouts</li>
                  <li>• Approve and verify purohits</li>
                  <li>• Monitor performance & feedback</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right card area */}
          <div className="flex items-center justify-center">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginBackground;
