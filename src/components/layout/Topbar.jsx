// Topbar component
import React, { useState } from "react";
import { FaBell, FaSearch, FaUserCircle, FaChevronDown, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../hooks/useAuth";
import { useAuthContext } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function Topbar() {
  const { user } = useAuth();
  const { logout } = useAuthContext();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log("Searching for:", searchQuery);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="hidden md:block fixed top-0 z-30 bg-white shadow-sm border-b border-orange-100 transition-all duration-300" style={{ left: '256px', right: '0' }}>
      <div className="px-6 py-4 flex items-center justify-between gap-6">
        {/* Left Side - Logo and Brand Name */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <img 
            src={logo} 
            alt="BMP Logo" 
            className="w-10 h-10 object-contain"
          />
          <span className="text-lg font-bold text-orange-900">Book My Purohit</span>
        </div>

        {/* Center - Search Bar */}
        <div className="flex-1 max-w-lg">
          <form onSubmit={handleSearch} className="relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-400 text-sm" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400"
            />
          </form>
        </div>

        {/* Right Side - Notifications and Profile */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* Notification Icon */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-orange-50 text-orange-600 transition-colors"
              aria-label="Notifications"
            >
              <FaBell className="text-lg" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowNotifications(false)}
                ></div>
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-orange-100 z-20">
                  <div className="p-4 border-b border-orange-100">
                    <h3 className="font-semibold text-orange-900">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    <div className="p-4 border-b border-orange-50 hover:bg-orange-50 cursor-pointer">
                      <p className="text-sm text-orange-900 font-medium">New booking received</p>
                      <p className="text-xs text-orange-600 mt-1">2 minutes ago</p>
                    </div>
                    <div className="p-4 border-b border-orange-50 hover:bg-orange-50 cursor-pointer">
                      <p className="text-sm text-orange-900 font-medium">Purohit approval pending</p>
                      <p className="text-xs text-orange-600 mt-1">1 hour ago</p>
                    </div>
                    <div className="p-4 border-b border-orange-50 hover:bg-orange-50 cursor-pointer">
                      <p className="text-sm text-orange-900 font-medium">Payment received</p>
                      <p className="text-xs text-orange-600 mt-1">3 hours ago</p>
                    </div>
                  </div>
                  <div className="p-4 text-center border-t border-orange-100">
                    <button className="text-sm text-orange-600 hover:text-orange-700">
                      View all notifications
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Admin Profile */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-orange-50 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-orange-600 flex items-center justify-center text-white font-semibold text-sm">
                {user?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <span className="text-sm font-medium text-orange-900">Admin</span>
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowProfileMenu(false)}
                ></div>
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-orange-100 z-20">
                  <div className="p-4 border-b border-orange-100">
                    <p className="font-semibold text-orange-900">{user?.name || "Admin"}</p>
                    <p className="text-sm text-orange-600">{user?.email || ""}</p>
                  </div>
                  <div className="py-2">
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate("/settings");
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-orange-900 hover:bg-orange-50 flex items-center gap-2"
                    >
                      <FaUserCircle className="text-orange-600" />
                      Profile Settings
                    </button>
                  </div>
                  <div className="border-t border-orange-100 py-2">
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <FaSignOutAlt className="text-red-600" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
