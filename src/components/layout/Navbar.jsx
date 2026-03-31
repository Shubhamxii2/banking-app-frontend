// src/components/layout/Navbar.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ userName = "Shu Baby" }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="px-6 py-3 flex justify-between items-center">

        {/* Left — Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="w-9 h-9 bg-white text-blue-700 font-bold text-xl
                          rounded-xl flex items-center justify-center">
            S
          </div>
          <div>
            <span className="text-xl font-bold tracking-wide">Shu Bank</span>
            <p className="text-blue-200 text-xs">Digital Banking Platform</p>
          </div>
        </div>

        {/* Right — User Info */}
        <div className="relative flex items-center gap-4">

          {/* Notification Bell (placeholder) */}
          <button className="text-blue-200 hover:text-white text-xl transition">
            🔔
          </button>

          {/* User Dropdown */}
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500
                       px-4 py-2 rounded-xl transition duration-150"
          >
            <div className="w-7 h-7 bg-white text-blue-700 font-bold
                            rounded-full flex items-center justify-center text-sm">
              {userName?.charAt(0)}
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-sm font-semibold leading-none">{userName}</p>
              <p className="text-blue-200 text-xs mt-0.5">Savings Account</p>
            </div>
            <span className="text-xs ml-1">▾</span>
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 top-12 w-48 bg-white text-gray-700
                            rounded-xl shadow-xl z-50 overflow-hidden border border-gray-100">
              <div className="px-4 py-3 bg-blue-50 border-b border-gray-100">
                <p className="text-sm font-semibold text-blue-700">{userName}</p>
                <p className="text-xs text-gray-400">Personal Account</p>
              </div>
              <button
                onClick={() => { navigate("/profile"); setDropdownOpen(false); }}
                className="w-full text-left px-4 py-3 text-sm hover:bg-blue-50
                           hover:text-blue-600 transition flex items-center gap-2"
              >
                👤 My Profile
              </button>
              <button
                onClick={() => { navigate("/profile/pin"); setDropdownOpen(false); }}
                className="w-full text-left px-4 py-3 text-sm hover:bg-blue-50
                           hover:text-blue-600 transition flex items-center gap-2"
              >
                🔐 Change PIN
              </button>
              <hr />
              <button
                onClick={() => alert("Logged out!")}
                className="w-full text-left px-4 py-3 text-sm text-red-500
                           hover:bg-red-50 transition flex items-center gap-2"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;