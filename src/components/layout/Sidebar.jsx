import React, { useState } from "react";
import { useAuthContext } from "../../contexts/AuthContext";
import { NavLink, useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { navigation } from "../../config/navigation";
import BMP from "../../assets/BMP.png";

export default function Sidebar({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuthContext();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex overflow-x-hidden">
      {/* Sidebar */}
      <aside
        className={`hidden md:flex flex-col flex-shrink-0 ${
          collapsed ? "w-20" : "w-64"
        } bg-gradient-to-b from-orange-600 to-yellow-500 text-white transition-all`}
      >
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">
              <img
                src={BMP}
                alt=" "
                style={{ height: "60px", objectFit: "cover " }}
              ></img>
            </span>
            {!collapsed && (
              <span className="text-lg font-bold ">BMP Admin</span>
            )}
          </div>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="p-2 rounded-md bg-white/10 hover:bg-white/20"
            aria-label="Toggle collapse"
          >
            {collapsed ? "»" : "«"}
          </button>
        </div>

        <nav className="p-3 space-y-1 flex-1">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "text-white/90 hover:bg-white/10"
                }`
              }
            >
              <span className="text-xl">{React.createElement(item.icon)}</span>
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-white/20">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/10"
          >
            <FaSignOutAlt className="text-xl" />
            {!collapsed && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40">
        <div className="flex items-center justify-between p-3 bg-white shadow-sm">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setMobileOpen((s) => !s)}
              className="p-2 rounded-md bg-orange-600 text-white text-sm"
              aria-label="Toggle menu"
            >
              ☰
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl">
                <img src={BMP} alt="" style={{ maxHeight: "40px" }} />
              </span>
              <span className="font-bold text-sm sm:text-base">BMP Admin</span>
            </div>
          </div>
          <div>
            <button
              onClick={handleLogout}
              className="px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm text-orange-700 border border-orange-200 hover:bg-orange-50 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black/50 z-30 top-14"
              onClick={() => setMobileOpen(false)}
            ></div>
            {/* Mobile menu */}
            <div className="bg-white shadow-md p-3 z-50 relative">
              <nav className="space-y-2">
                {navigation.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 p-2 rounded-lg text-sm ${
                        isActive
                          ? "bg-orange-100 text-orange-700"
                          : "text-gray-700 hover:bg-gray-100"
                      }`
                    }
                  >
                    <span className="text-lg">
                      {React.createElement(item.icon)}
                    </span>
                    <span>{item.label}</span>
                  </NavLink>
                ))}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 p-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100"
                >
                  <FaSignOutAlt className="text-lg" />
                  <span>Logout</span>
                </button>
              </nav>
            </div>
          </>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 min-h-screen bg-orange-50 w-full min-w-0 overflow-x-hidden ">
        <main className="pt-16 md:pt-6 p-3 sm:p-4 md:p-6 w-full max-w-full overflow-x-hidden">
          <div className="w-full max-w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}
