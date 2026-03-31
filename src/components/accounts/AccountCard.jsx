// src/components/accounts/AccountCard.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Modal from "../common/Modal";

const BASE_URL = "http://localhost:1436";

const AccountCard = ({ account, onClose }) => {
  const navigate = useNavigate();
  const [showCloseModal, setShowCloseModal] = useState(false);
  const [closing,        setClosing]        = useState(false);
  const [showBalance,    setShowBalance]    = useState(false);

  const masked = account?.accountNo
    ? "•••• •••• " + String(account.accountNo).slice(-4)
    : "•••• •••• ••••";

  const typeConfig = {
  SAVINGS: { gradient: "from-blue-600 to-blue-500",   icon: "🏦", label: "Savings" },
  Saving:  { gradient: "from-blue-600 to-blue-500",   icon: "🏦", label: "Savings" },
  CURRENT: { gradient: "from-indigo-600 to-blue-500", icon: "🏢", label: "Current" },
  Current: { gradient: "from-indigo-600 to-blue-500", icon: "🏢", label: "Current" },
  SALARY:  { gradient: "from-cyan-600 to-blue-500",   icon: "💼", label: "Salary"  },
};

  // ✅ use account.type (not account.accountType)
  const config = typeConfig[account?.type] || typeConfig.SAVINGS;

  // ✅ check status (not account.active / account.isActive)
  const isActive = (account?.status ?? account?.status) === "WORKING";

  const handleClose = async () => {
    setClosing(true);
    try {
      // ✅ Correct endpoint: DELETE /account/{accountNo}
      const res = await fetch(`${BASE_URL}/account/${account.accountNo}`, {
        method: "DELETE",
      });
      const msg = await res.text();
      alert(msg);
      onClose?.(account.accountNo);
    } catch {
      alert("Failed to close account.");
    } finally {
      setClosing(false);
      setShowCloseModal(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-lg
                      transition duration-200 overflow-hidden border border-blue-50">

        {/* Top Gradient Banner */}
        <div className={`bg-gradient-to-r ${config.gradient} text-white p-5`}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-blue-100 text-xs uppercase tracking-widest font-medium">
                {config.label} Account
              </p>
              <p className="font-mono text-lg tracking-widest mt-1">{masked}</p>
              {/* ✅ account.name (single field, not firstName + lastName) */}
              <p className="text-blue-200 text-xs mt-0.5">{account?.name}</p>
            </div>
            <div className="text-3xl">{config.icon}</div>
          </div>

          {/* Balance Row */}
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-blue-100 text-xs">Available Balance</p>
              <p className="text-2xl font-bold mt-0.5">
                {showBalance
                  ? `₹${account?.balance?.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}`
                  : "₹ ••••••"}
              </p>
            </div>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="text-blue-200 hover:text-white text-xl transition"
              title={showBalance ? "Hide Balance" : "Show Balance"}
            >
              {showBalance ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        {/* Bottom Action Row */}
        <div className="p-4 flex flex-wrap gap-2 justify-between items-center">

          {/* ✅ status badge */}
          <span className={`text-xs px-3 py-1 rounded-full font-semibold
            ${isActive
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-500"}`}>
            {isActive ? "● Active" : `● ${account?.status ?? account?.status}`}
          </span>

          <div className="flex gap-2 flex-wrap">
            <Button size="sm" variant="outline"
              onClick={() => navigate("/deposit",
                { state: { accountNo: account.accountNo } })}>
              💰 Deposit
            </Button>
            <Button size="sm" variant="outline"
              onClick={() => navigate("/withdraw",
                { state: { accountNo: account.accountNo } })}>
              💸 Withdraw
            </Button>
            <Button size="sm" variant="outline"
              onClick={() => navigate("/transactions",
                { state: { accountNo: account.accountNo } })}>
              📋 History
            </Button>
            <Button size="sm" variant="danger"
              onClick={() => setShowCloseModal(true)}>
              🗑️ Close
            </Button>
          </div>
        </div>
      </div>

      {/* Close Modal */}
      <Modal
        isOpen={showCloseModal}
        onClose={() => setShowCloseModal(false)}
        title="Close Account"
        onConfirm={handleClose}
        confirmText="Yes, Close Account"
        confirmVariant="danger"
        loading={closing}
      >
        <div className="space-y-3">
          <p className="text-gray-600">
            Are you sure you want to close account ending in{" "}
            <span className="font-bold text-gray-800">
              {String(account?.accountNo).slice(-4)}
            </span>?
          </p>
          <div className="bg-red-50 border border-red-200 rounded-xl p-3
                          text-sm text-red-600">
            ⚠️ This action cannot be undone.
          </div>
        </div>
      </Modal>
    </>
  );
};

export default AccountCard;