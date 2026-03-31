// src/components/dashboard/BalanceCard.jsx

import { useState } from "react";

const BalanceCard = ({ accountNo, accountType, accountName, balance, status }) => {
  const [showBalance, setShowBalance] = useState(false);

  const masked = accountNo
    ? "•••• •••• " + String(accountNo).slice(-4)
    : "•••• •••• ••••";

  const typeColors = {
  SAVINGS: "from-blue-600 to-blue-400",
  Saving:  "from-blue-600 to-blue-400",
  CURRENT: "from-indigo-600 to-blue-500",
  Current: "from-indigo-600 to-blue-500",
  SALARY:  "from-cyan-600 to-blue-400",
};

  const gradient = typeColors[accountType] || "from-blue-600 to-blue-400";

  // ✅ status check
  const isActive = status === "WORKING";

  return (
    <div className={`bg-gradient-to-br ${gradient} text-white rounded-2xl
                     shadow-lg p-6 flex flex-col justify-between min-h-[180px]
                     hover:shadow-xl transition duration-200`}>

      {/* Top */}
      <div className="flex justify-between items-start">
        <div>
          <p className="text-blue-100 text-sm font-medium uppercase tracking-wide">
            {accountType || "Savings"} Account
          </p>
          <p className="text-white font-mono text-lg mt-1 tracking-widest">
            {masked}
          </p>
          {/* ✅ single name field */}
          <p className="text-blue-200 text-xs mt-0.5">{accountName}</p>
        </div>
        <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl
                        flex items-center justify-center text-xl">
          🏦
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-4">
        <p className="text-blue-100 text-xs uppercase tracking-wide">
          Available Balance
        </p>
        <div className="flex items-center justify-between mt-1">
          <p className="text-3xl font-bold">
            {showBalance
              ? `₹${balance?.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
              : "₹ ••••••"}
          </p>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="text-blue-200 hover:text-white text-xl transition"
            title={showBalance ? "Hide" : "Show Balance"}
          >
            {showBalance ? "🙈" : "👁️"}
          </button>
        </div>

        {/* ✅ status badge */}
        <span className={`mt-3 inline-block text-xs px-3 py-1 rounded-full font-semibold
          ${isActive
            ? "bg-white bg-opacity-20 text-white"
            : "bg-red-400 bg-opacity-80 text-white"}`}>
          {isActive ? "● Active" : `● ${status}`}
        </span>
      </div>

    </div>
  );
};

export default BalanceCard;