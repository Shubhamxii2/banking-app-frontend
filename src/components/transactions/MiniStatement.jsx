// src/components/transactions/MiniStatement.jsx

import { useState, useEffect } from "react";
import LoadingSpinner from "../common/LoadingSpinner";

const BASE_URL = "http://localhost:1436";

const MiniStatement = ({ accountNo }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);

  useEffect(() => {
    const fetchMini = async () => {
      if (!accountNo) return;
      setLoading(true);
      try {
        // ✅ Correct endpoint: GET /account/{accNo}/mini-statement
        const res  = await fetch(`${BASE_URL}/account/${accountNo}/mini-statement`);
        const data = await res.json();
        setTransactions(data);
      } catch {
        setError("Failed to load mini statement.");
      } finally {
        setLoading(false);
      }
    };
    fetchMini();
  }, [accountNo]);

  if (loading) return <LoadingSpinner size="sm" message="Loading statement..." />;
  if (error)   return <p className="text-red-500 text-sm">{error}</p>;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-blue-50 overflow-hidden">

      <div className="px-5 py-4 bg-blue-600 text-white flex justify-between items-center">
        <div>
          <h3 className="font-bold text-base">Mini Statement</h3>
          <p className="text-blue-200 text-xs mt-0.5">Last 5 transactions</p>
        </div>
        <span className="text-2xl">📋</span>
      </div>

      <div className="divide-y divide-gray-50">
        {transactions.map((txn) => {
          // ✅ txnType (not type), timestamp (not date)
          const isCredit = txn.txnType === "DEPOSIT" || txn.txnType === "TRANSFER_CREDIT";
          return (
            <div key={txn.txnId}
              className="flex items-center justify-between px-5 py-3
                         hover:bg-gray-50 transition">

              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg
                  ${isCredit ? "bg-green-100" : "bg-red-100"}`}>
                  {isCredit ? "⬇️" : "⬆️"}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    {txn.description || txn.txnType}
                  </p>
                  {/* ✅ timestamp (not date) */}
                  <p className="text-xs text-gray-400">
                    {new Date(txn.timestamp).toLocaleDateString("en-IN", {
                      day: "2-digit", month: "short", year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className={`text-sm font-bold
                  ${isCredit ? "text-green-600" : "text-red-500"}`}>
                  {isCredit ? "+" : "-"}₹{txn.amount?.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-gray-400">
                  Bal: ₹{txn.balanceAfter?.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MiniStatement;