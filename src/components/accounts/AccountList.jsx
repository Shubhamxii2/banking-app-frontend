// src/components/accounts/AccountList.jsx

import { useState, useEffect } from "react";
import AccountCard from "./AccountCard";
import LoadingSpinner from "../common/LoadingSpinner";

const BASE_URL = "http://localhost:1436"; // ✅ correct port

// 🧪 Dummy — matches real backend field names
const DUMMY_ACCOUNTS = [
  {
    accountNo:   1234567890,
    name:        "Shu Baby",       // ✅ name (not firstName/lastName)
    type:        "SAVINGS",        // ✅ type (not accountType)
    balance:     125000.50,
    status:   "WORKING",        // ✅ status (not active/isActive)
  },
  {
    accountNo:   9876543210,
    name:        "Shu Baby",
    type:        "CURRENT",
    balance:     45000.00,
    status:   "WORKING",
  },
];

const AccountList = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const fetchAccounts = async () => {
    setLoading(true);
    setError(null);
    try {
      // ✅ Correct endpoint
      const res  = await fetch(`${BASE_URL}/accounts`);
      const data = await res.json();
      setAccounts(data);

      // 🧪 Comment above & uncomment below to use dummy data:
      // await new Promise((r) => setTimeout(r, 800));
      // setAccounts(DUMMY_ACCOUNTS);
    } catch (err) {
      setError("Failed to load accounts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAccounts(); }, []);

  const handleAccountClosed = (closedAccountNo) => {
    setAccounts((prev) =>
      prev.filter((acc) => acc.accountNo !== closedAccountNo)
    );
  };

  if (loading) return <LoadingSpinner fullPage message="Loading your accounts..." />;

  if (error) return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
      <p className="text-red-500 font-medium">{error}</p>
      <button onClick={fetchAccounts}
        className="mt-3 text-sm text-blue-600 hover:underline">
        🔄 Try Again
      </button>
    </div>
  );

  if (accounts.length === 0) return (
    <div className="bg-blue-50 border border-blue-100 rounded-2xl
                    p-10 text-center text-gray-500">
      <p className="text-4xl mb-3">🏦</p>
      <p className="font-semibold text-gray-700">No accounts found</p>
      <p className="text-sm mt-1">Create your first account to get started!</p>
    </div>
  );

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500 font-medium">
        Showing{" "}
        <span className="text-blue-600 font-bold">{accounts.length}</span>{" "}
        account{accounts.length > 1 ? "s" : ""}
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {accounts.map((acc) => (
          <AccountCard
            key={acc.accountNo}
            account={acc}
            onClose={handleAccountClosed}
          />
        ))}
      </div>
    </div>
  );
};

export default AccountList;