// Settings page
import React, { useState } from "react";
import ServiceTypeSettings from "./ServiceTypeSettings";

export default function Settings() {
  const [key, setKey] = useState("serviceType");
  // Optional: Add error and success handlers if needed for notifications
  // const [error, setError] = useState(null);
  // const [success, setSuccess] = useState(null);


  return (
    <div className="space-y-4 md:space-y-6 w-full max-w-full overflow-x-hidden">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-orange-900">Settings</h1>
          <p className="text-xs md:text-sm text-orange-800">Configure platform settings</p>
        </div>
      </header>

      <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/80 backdrop-blur-md shadow-md">
        {/* Tabs Navigation */}
        <div className="border-b border-orange-200 mb-4">
          <div className="flex space-x-1">
            <button
              onClick={() => setKey("serviceType")}
              className={`px-4 py-2 md:px-6 md:py-3 text-sm md:text-base font-medium transition-colors ${
                key === "serviceType"
                  ? "text-orange-600 border-b-2 border-orange-600"
                  : "text-orange-700 hover:text-orange-600 hover:border-b-2 hover:border-orange-300"
              }`}
            >
              Service Type
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {key === "serviceType" && (
          <div className="mt-4">
            <ServiceTypeSettings />
          </div>
        )}
      </div>
    </div>
  );
}
