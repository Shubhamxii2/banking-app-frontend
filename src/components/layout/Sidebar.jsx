// src/components/layout/Sidebar.jsx

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const menuSections = [
  {
    section: "Main",
    items: [
      { label: "Dashboard",    icon: "🏠", route: "/"             , ready: true  },
      { label: "Accounts",     icon: "🏦", route: "/accounts"     , ready: true  },
      { label: "Transactions", icon: "💳", route: "/transactions" , ready: true  },
      { label: "Statements",   icon: "🧾", route: "/statements"   , ready: true  },
    ],
  },
  {
    section: "Actions",
    items: [
      { label: "Deposit",         icon: "💰", route: "/deposit"        , ready: true  },
      { label: "Withdraw",        icon: "💸", route: "/withdraw"       , ready: true  },
      { label: "Fund Transfer",   icon: "🔄", route: "/transfer"       , ready: true  },
      { label: "Fixed Deposit",   icon: "📈", route: "/fixed-deposit"  , ready: true  },
      { label: "NEFT/IMPS/UPI",   icon: "🏧", route: "#"              , ready: false },
      { label: "Bill Payment",    icon: "🧾", route: "#"              , ready: false },
    ],
  },
  {
    section: "More",
    items: [
      { label: "Loan / EMI",        icon: "🏠", route: "#", ready: false },
      { label: "Cheque Book",       icon: "📋", route: "#", ready: false },
      { label: "Card Block",        icon: "💳", route: "#", ready: false },
      { label: "Beneficiary",       icon: "👥", route: "#", ready: false },
      { label: "ATM / Branch",      icon: "📍", route: "#", ready: false },
    ],
  },
];

const Sidebar = () => {
  const navigate   = useNavigate();
  const location   = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleClick = (item) => {
    if (!item.ready) return; // block under-dev clicks
    navigate(item.route);
  };

  return (
    <div className={`bg-white border-r border-blue-100 shadow-sm
                     flex flex-col transition-all duration-300
                     ${collapsed ? "w-16" : "w-60"} min-h-screen`}>

      {/* Collapse Toggle */}
      <div className="flex justify-end p-3 border-b border-blue-50">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-blue-600 hover:bg-blue-50 rounded-lg p-1.5
                     transition text-sm font-bold"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* Menu Sections */}
      <nav className="flex flex-col gap-1 px-2 py-3 flex-1 overflow-y-auto">
        {menuSections.map((section) => (
          <div key={section.section} className="mb-3">

            {/* Section Label */}
            {!collapsed && (
              <p className="text-xs font-semibold text-blue-400 uppercase
                            tracking-widest px-3 mb-1">
                {section.section}
              </p>
            )}

            {/* Section Items */}
            {section.items.map((item) => {
              const isActive = location.pathname === item.route && item.ready;

              return (
                <button
                  key={item.label}
                  onClick={() => handleClick(item)}
                  title={collapsed ? item.label : ""}
                  className={`w-full flex items-center gap-3 px-3 py-2.5
                              rounded-xl text-sm font-medium transition duration-150
                              ${isActive
                                ? "bg-blue-600 text-white shadow-md"
                                : item.ready
                                  ? "text-gray-600 hover:bg-blue-50 hover:text-blue-700"
                                  : "text-gray-300 cursor-not-allowed"
                              }`}
                >
                  {/* Icon */}
                  <span className="text-lg flex-shrink-0">{item.icon}</span>

                  {/* Label + Badge */}
                  {!collapsed && (
                    <div className="flex items-center justify-between w-full">
                      <span>{item.label}</span>
                      {!item.ready && (
                        <span className="text-[10px] bg-gray-100 text-gray-400
                                         px-1.5 py-0.5 rounded-full font-medium">
                          Soon
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      {!collapsed && (
        <div className="p-4 text-xs text-gray-400 text-center border-t border-blue-50">
          <p>Shu Bank v1.0</p>
          <p className="text-blue-300 mt-0.5">Full Stack Project</p>
        </div>
      )}

    </div>
  );
};

export default Sidebar;
