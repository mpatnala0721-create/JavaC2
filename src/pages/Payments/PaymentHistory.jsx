// PaymentHistory page
import React from "react";

export default function PaymentHistory() {
  return (
    <div className="space-y-4 md:space-y-6 w-full max-w-full overflow-x-hidden">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-orange-900">Payment History</h1>
          <p className="text-xs md:text-sm text-orange-800">View all payment transactions</p>
        </div>
      </header>

      <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/80 backdrop-blur-md shadow-md">
        <p className="text-sm md:text-base text-orange-700">Payment history will be displayed here.</p>
      </div>
    </div>
  );
}
