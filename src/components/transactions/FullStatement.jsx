// src/components/transactions/FullStatement.jsx

import { useState } from "react";
import LoadingSpinner from "../common/LoadingSpinner";
import Button from "../common/Button";

const BASE_URL = "http://localhost:1436";

const FullStatement = ({ accountNo = 1234567890, accountHolder = "Shu Baby" }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading,      setLoading]      = useState(false);
  const [pdfLoading,   setPdfLoading]   = useState(false);
  const [error,        setError]        = useState(null);
  const [fetched,      setFetched]      = useState(false);

  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      // ✅ Correct endpoint: GET /account/{accNo}/full-statement
      const res  = await fetch(`${BASE_URL}/account/${accountNo}/full-statement`);
      const data = await res.json();
      setTransactions(data);
      setFetched(true);
    } catch {
      setError("Failed to fetch statement. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePdfDownload = async () => {
    setPdfLoading(true);
    try {
      // ✅ Correct endpoint: GET /account/{accountNo}/statement/pdf
      const res  = await fetch(`${BASE_URL}/account/${accountNo}/statement/pdf`);
      const blob = await res.blob();
      const url  = window.URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = `Statement_${accountNo}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      alert("Failed to download PDF.");
    } finally {
      setPdfLoading(false);
    }
  };

  // ✅ txnType-based detection for summary
  const totalCredit = transactions
    .filter((t) => t.txnType === "DEPOSIT" || t.txnType === "TRANSFER_CREDIT")
    .reduce((s, t) => s + t.amount, 0);

  const totalDebit = transactions
    .filter((t) => t.txnType === "WITHDRAW" || t.txnType === "TRANSFER_DEBIT")
    .reduce((s, t) => s + t.amount, 0);

  return (
    <div className="bg-white rounded-2xl shadow-md border border-blue-50 overflow-hidden">

      <div className="px-5 py-4 bg-blue-600 text-white flex justify-between items-center">
        <div>
          <h3 className="font-bold text-base">Full Statement</h3>
          <p className="text-blue-200 text-xs mt-0.5">Complete transaction history</p>
        </div>
        <span className="text-2xl">📄</span>
      </div>

      {/* Fetch Button */}
      <div className="p-5 border-b border-gray-100 bg-gray-50 flex gap-4 items-center">
        <Button variant="primary" onClick={handleFetch} loading={loading}>
          {loading ? "Fetching..." : "Load Full Statement"}
        </Button>
        {fetched && (
          <Button variant="success" size="sm"
            loading={pdfLoading} onClick={handlePdfDownload}>
            {pdfLoading ? "Downloading..." : "⬇️ Download PDF"}
          </Button>
        )}
      </div>

      {error && <p className="text-red-500 text-sm p-4">⚠️ {error}</p>}

      {loading && (
        <div className="p-8">
          <LoadingSpinner size="md" message="Generating your statement..." />
        </div>
      )}

      {fetched && !loading && (
        <>
          {/* Summary */}
          <div className="grid grid-cols-3 gap-4 p-5 border-b border-gray-100">
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 uppercase">Transactions</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">
                {transactions.length}
              </p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 uppercase">Total Credit</p>
              <p className="text-xl font-bold text-green-600 mt-1">
                +₹{totalCredit.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="bg-red-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 uppercase">Total Debit</p>
              <p className="text-xl font-bold text-red-500 mt-1">
                -₹{totalDebit.toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          {/* Account Info */}
          <div className="px-5 py-3 bg-blue-50 text-sm border-b border-blue-100
                          flex justify-between items-center">
            <div>
              <span className="text-gray-500">Account Holder: </span>
              <span className="font-semibold text-gray-800">{accountHolder}</span>
              <span className="mx-3 text-gray-300">|</span>
              <span className="text-gray-500">Account No: </span>
              <span className="font-semibold text-gray-800">
                ••••{String(accountNo).slice(-4)}
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-5 py-3 text-left">Date & Time</th>
                  <th className="px-5 py-3 text-left">Description</th>
                  <th className="px-5 py-3 text-center">Type</th>
                  <th className="px-5 py-3 text-right">Amount</th>
                  <th className="px-5 py-3 text-right">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {transactions.map((txn) => {
                  // ✅ txnType-based detection
                  const isCredit = txn.txnType === "DEPOSIT" || txn.txnType === "TRANSFER_CREDIT";
                  return (
                    <tr key={txn.txnId} className="hover:bg-gray-50 transition">
                      <td className="px-5 py-3.5 text-gray-500 whitespace-nowrap">
                        {/* ✅ timestamp (not date) */}
                        {new Date(txn.timestamp).toLocaleDateString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric",
                        })}
                        <br />
                        <span className="text-xs text-gray-400">
                          {new Date(txn.timestamp).toLocaleTimeString("en-IN", {
                            hour: "2-digit", minute: "2-digit",
                          })}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-700">
                        {txn.description || txn.txnType}
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold
                          ${isCredit
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-500"}`}>
                          {/* ✅ show txnType directly */}
                          {txn.txnType?.replace("_", " ")}
                        </span>
                      </td>
                      <td className={`px-5 py-3.5 text-right font-semibold
                        ${isCredit ? "text-green-600" : "text-red-500"}`}>
                        {isCredit ? "+" : "-"}₹{txn.amount?.toLocaleString("en-IN")}
                      </td>
                      <td className="px-5 py-3.5 text-right text-gray-600">
                        ₹{txn.balanceAfter?.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default FullStatement;