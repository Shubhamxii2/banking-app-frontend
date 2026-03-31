// src/components/dashboard/AccountOverview.jsx

import { useState, useEffect } from "react";
import BalanceCard from "./BalanceCard";
import LoadingSpinner from "../common/LoadingSpinner";

const BASE_URL = "http://localhost:1436";

const AccountOverview = () => {
  const [accounts, setAccounts] = useState([]);
  const [fds, setFds] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    const fetchAccounts = async () => {
      setLoading(true);
      try {
        // ✅ Real API call
        const res  = await fetch(`${BASE_URL}/accounts`);
        const data = await res.json();
        setAccounts(data);
      } catch {
        setError("Failed to load accounts.");
      } finally {
        setLoading(false);
      }
    };
    fetchAccounts();
  }, []);

  useEffect(() => {
    const fetchFds = async () => {
      setLoading(true);
      try {
        // ✅ Real API call
        const res  = await fetch(`${BASE_URL}/fds`);
        const data = await res.json();
        setFds(data);
      } catch {
        setError("Failed to load Fixed Deposits.");
      } finally {
        setLoading(false);
      }
    };
    fetchFds();
  }, []);

  // ✅ use account.balance (correct field)
  const totalBalance = accounts.reduce((sum, acc) => sum + (acc.balance || 0), 0);

  // ✅ use acc.status
  const activeCount  = accounts.filter((a) => a.status === "WORKING").length;
  const fdCount  = fds.length;

  if (loading) return <LoadingSpinner fullPage message="Loading your accounts..." />;

  if (error) return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
      <p className="text-red-500">{error}</p>
    </div>
  );

  return (
    <div className="space-y-6">

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-blue-600 text-white rounded-2xl p-5 shadow-md">
          <p className="text-blue-100 text-sm uppercase tracking-wide">
            Total Balance
          </p>
          <p className="text-3xl font-bold mt-2">
            ₹{totalBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
          <p className="text-blue-200 text-xs mt-2">Across all accounts</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-md border border-blue-100">
          <p className="text-gray-500 text-sm uppercase tracking-wide">
            Total Accounts
          </p>
          <p className="text-3xl font-bold text-blue-700 mt-2">
            {accounts.length}
          </p>
          <p className="text-gray-400 text-xs mt-2">
            {activeCount} active
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-md border border-blue-100">
          <p className="text-gray-500 text-sm uppercase tracking-wide">
            Fixed Deposits
          </p>
          <p className="text-3xl font-bold text-blue-700 mt-2">{fdCount}</p>
          <p className="text-gray-400 text-xs mt-2">
            View in FD section
          </p>
        </div>

      </div>

      {/* Balance Cards */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4">🏦 My Accounts</h3>
        {accounts.length === 0 ? (
          <div className="bg-blue-50 border border-blue-100 rounded-2xl
                          p-8 text-center text-gray-500">
            <p className="text-3xl mb-2">🏦</p>
            <p className="font-semibold">No accounts yet</p>
            <p className="text-sm mt-1">Go to Accounts to create one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {accounts.map((acc) => (
              <BalanceCard
                key={acc.accountNo}
                accountNo={acc.accountNo}
                accountType={acc.type}        // ✅ acc.type
                accountName={acc.name}         // ✅ acc.name
                balance={acc.balance}
                status={acc.status}      // ✅ acc.status
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default AccountOverview;