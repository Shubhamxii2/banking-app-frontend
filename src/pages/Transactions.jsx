// src/pages/Transactions.jsx

import { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import TransactionList from "../components/transactions/TransactionList";

const BASE_URL = "http://localhost:1436";

const Transactions = () => {
  const [accounts,   setAccounts]   = useState([]);
  const [selectedNo, setSelectedNo] = useState("");

  useEffect(() => {
    fetch(`${BASE_URL}/accounts`)
      .then((r) => r.json())
      .then((data) => {
        setAccounts(data);
        if (data.length > 0) setSelectedNo(data[0].accountNo);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <Header
        title="Transaction History"
        subtitle="View and search all your transactions"
        icon="💳"
      />

      {/* Account Selector */}
      {accounts.length > 1 && (
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-600">Account:</label>
          <select
            value={selectedNo}
            onChange={(e) => setSelectedNo(Number(e.target.value))}
            className="border border-gray-200 rounded-xl px-4 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {accounts.map((acc) => (
              <option key={acc.accountNo} value={acc.accountNo}>
                {acc.name} — ••••{String(acc.accountNo).slice(-4)} ({acc.type})
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedNo && <TransactionList accountNo={selectedNo} />}
    </div>
  );
};

export default Transactions;