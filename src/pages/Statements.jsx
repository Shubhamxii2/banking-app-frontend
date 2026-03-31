// src/pages/Statements.jsx

import { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import MiniStatement from "../components/transactions/MiniStatement";
import FullStatement from "../components/transactions/FullStatement";

const BASE_URL = "http://localhost:1436";

const Statements = () => {
  const [accounts,   setAccounts]   = useState([]);
  const [selectedAcc, setSelectedAcc] = useState(null);

  useEffect(() => {
    fetch(`${BASE_URL}/accounts`)
      .then((r) => r.json())
      .then((data) => {
        setAccounts(data);
        if (data.length > 0) setSelectedAcc(data[0]);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <Header
        title="Statements"
        subtitle="View mini statement or download full statement"
        icon="🧾"
      />

      {/* Account Selector */}
      {accounts.length > 1 && (
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-600">Account:</label>
          <select
            value={selectedAcc?.accountNo || ""}
            onChange={(e) => {
              const acc = accounts.find(
                (a) => a.accountNo === Number(e.target.value)
              );
              setSelectedAcc(acc);
            }}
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

      {selectedAcc && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          <MiniStatement accountNo={selectedAcc.accountNo} />
          <FullStatement
            accountNo={selectedAcc.accountNo}
            accountHolder={selectedAcc.name}
          />
        </div>
      )}
    </div>
  );
};

export default Statements;