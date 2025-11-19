// Dashboard page
// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

const cards = [
  { label: "Total Users", value: "5,320" },
  { label: "Total Purohits", value: "245" },
  { label: "Today's Bookings", value: "42" },
  { label: "Total Revenue", value: "₹12,40,500" }
];

// dummy chart data — fetch real values from API and map here
const bookingsData = {
  labels: ["Oct 1", "Oct 5", "Oct 10", "Oct 15", "Oct 20", "Oct 25", "Oct 30"],
  datasets: [
    {
      label: "Bookings",
      data: [12, 20, 18, 30, 24, 36, 42],
      fill: true,
      tension: 0.3,
      borderColor: "#C2410C",
      backgroundColor: "rgba(234,88,12,0.12)"
    }
  ]
};

const revenueData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  datasets: [
    {
      label: "Revenue (₹)",
      data: [12000, 24000, 18000, 32000, 45000, 62000, 75000],
      backgroundColor: "rgba(234,88,12,0.9)",
      borderRadius: 6
    }
  ]
};

export default function Dashboard() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="space-y-4 md:space-y-6 w-full max-w-full overflow-x-hidden">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-orange-900">Dashboard</h1>
          <p className="text-xs md:text-sm text-orange-800">Overview of your BMP platform</p>
        </div>
      </header>

      {/* Dashboard Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 w-full">
        {cards.map((card) => (
          <div key={card.label} className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/80 backdrop-blur-md shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm text-orange-700 font-medium truncate">{card.label}</p>
                <p className="text-xl md:text-2xl font-semibold text-orange-600 truncate">{card.value}</p>
              </div>
              <div className="p-2 md:p-3 rounded-lg bg-orange-50 flex-shrink-0 ml-2">
                {/* small icon placeholder */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-orange-600 md:w-7 md:h-7">
                  <path d="M12 2v20M2 12h20" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        ))} 
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4 w-full">
        <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/80 backdrop-blur-md shadow-md w-full overflow-hidden">
          <h3 className="text-sm md:text-base font-semibold text-orange-800 mb-3">Bookings Trend</h3>
          <div className="h-48 md:h-64 w-full relative">
            <Line data={bookingsData} options={{ 
              responsive: true, 
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: {
                  ticks: {
                    maxTicksLimit: isMobile ? 5 : 7
                  }
                }
              }
            }} />
          </div>
        </div>

        <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/80 backdrop-blur-md shadow-md w-full overflow-hidden">
          <h3 className="text-sm md:text-base font-semibold text-orange-800 mb-3">Revenue (Monthly)</h3>
          <div className="h-48 md:h-64 w-full relative">
            <Bar data={revenueData} options={{ 
              responsive: true, 
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: {
                  ticks: {
                    maxTicksLimit: isMobile ? 5 : 7
                  }
                }
              }
            }} />
          </div>
        </div>
      </section>

      {/* Recent Bookings table (simple placeholder) */}
      <section className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/70 backdrop-blur-md shadow-md w-full overflow-x-auto">
        <h3 className="text-sm md:text-base font-semibold text-orange-800 mb-3">Recent Bookings</h3>
        <div className="overflow-x-auto -mx-3 md:mx-0 w-full">
          <div className="inline-block min-w-full px-3 md:px-0">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="text-xs md:text-sm text-orange-700">
                  <th className="py-2 px-2 md:px-4">Booking ID</th>
                  <th className="py-2 px-2 md:px-4">User</th>
                  <th className="py-2 px-2 md:px-4 hidden sm:table-cell">Purohit</th>
                  <th className="py-2 px-2 md:px-4 hidden md:table-cell">Service</th>
                  <th className="py-2 px-2 md:px-4 hidden lg:table-cell">Date</th>
                  <th className="py-2 px-2 md:px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm">#B00124</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm">Ravi Kumar</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm hidden sm:table-cell">Purohit S.</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm hidden md:table-cell">Satyanarayana Pooja</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm hidden lg:table-cell">2025-10-28</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm text-green-600">Completed</td>
                </tr>
                <tr className="border-t">
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm">#B00123</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm">Sowmya R</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm hidden sm:table-cell">Purohit R.</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm hidden md:table-cell">Navagraha Pooja</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm hidden lg:table-cell">2025-10-27</td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm text-yellow-600">Pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
