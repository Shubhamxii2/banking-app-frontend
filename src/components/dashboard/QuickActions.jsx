// src/components/dashboard/QuickActions.jsx

import { useNavigate } from "react-router-dom";

const actions = [
  {
    label: "Deposit",
    icon: "💰",
    route: "/deposit",
    bg: "bg-blue-50 hover:bg-blue-100",
    iconBg: "bg-blue-100",
    text: "text-blue-700",
  },
  {
    label: "Withdraw",
    icon: "💸",
    route: "/withdraw",
    bg: "bg-indigo-50 hover:bg-indigo-100",
    iconBg: "bg-indigo-100",
    text: "text-indigo-700",
  },
  {
    label: "Transfer",
    icon: "🔄",
    route: "/transfer",
    bg: "bg-cyan-50 hover:bg-cyan-100",
    iconBg: "bg-cyan-100",
    text: "text-cyan-700",
  },
  {
    label: "Fixed Deposit",
    icon: "📈",
    route: "/fixed-deposit",
    bg: "bg-sky-50 hover:bg-sky-100",
    iconBg: "bg-sky-100",
    text: "text-sky-700",
  },
  {
    label: "Statement",
    icon: "🧾",
    route: "/statements",
    bg: "bg-blue-50 hover:bg-blue-100",
    iconBg: "bg-blue-100",
    text: "text-blue-700",
  },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h3 className="text-lg font-bold text-gray-800 mb-5">⚡ Quick Actions</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {actions.map((action) => (
          <button
            key={action.label}
            onClick={() => navigate(action.route)}
            className={`${action.bg} ${action.text} rounded-2xl p-4
                        flex flex-col items-center gap-2 transition duration-200
                        cursor-pointer border border-transparent
                        hover:border-blue-200 hover:shadow-sm`}
          >
            <div className={`${action.iconBg} w-12 h-12 rounded-xl
                            flex items-center justify-center text-2xl`}>
              {action.icon}
            </div>
            <span className="text-sm font-semibold text-center">
              {action.label}
            </span>
          </button>
        ))}
      </div>

    </div>
  );
};

export default QuickActions;