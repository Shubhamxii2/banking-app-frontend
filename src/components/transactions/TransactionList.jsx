// src/components/transactions/TransactionList.jsx

import { useState, useEffect } from "react";
import LoadingSpinner from "../common/LoadingSpinner";

const BASE_URL = "http://localhost:1436";
const PAGE_SIZE = 5;

const TransactionList = ({ accountNo }) => {
  const [transactions, setTransactions] = useState([]);
  const [filtered,     setFiltered]     = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);
  const [filter,       setFilter]       = useState("ALL");
  const [search,       setSearch]       = useState("");
  const [page,         setPage]         = useState(1);

  useEffect(() => {
    const fetchAll = async () => {
      if (!accountNo) return;
      setLoading(true);
      try {
        // ✅ Correct endpoint: GET /transaction/by-account?accountNo=
        const res  = await fetch(`${BASE_URL}/transaction/by-account?accountNo=${accountNo}`);
        const data = await res.json();
        setTransactions(data);
        setFiltered(data);
      } catch {
        setError("Failed to load transactions.");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [accountNo]);

  useEffect(() => {
    let result = [...transactions];
    if (filter !== "ALL") {
      // ✅ txnType values: DEPOSIT, WITHDRAW, TRANSFER_DEBIT, TRANSFER_CREDIT
      if (filter === "CREDIT") {
        result = result.filter((t) =>
          t.txnType === "DEPOSIT" || t.txnType === "TRANSFER_CREDIT"
        );
      } else {
        result = result.filter((t) =>
          t.txnType === "WITHDRAW" || t.txnType === "TRANSFER_DEBIT"
        );
      }
    }
    if (search.trim()) {
      result = result.filter((t) =>
        (t.description || t.txnType)
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }
    setFiltered(result);
    setPage(1);
  }, [filter, search, transactions]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading) return <LoadingSpinner fullPage message="Loading transactions..." />;
  if (error)   return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
      <p className="text-red-500">{error}</p>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow-md border border-blue-50 overflow-hidden">

      <div className="px-5 py-4 bg-blue-600 text-white">
        <h3 className="font-bold text-base">Transaction History</h3>
        <p className="text-blue-200 text-xs mt-0.5">
          {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Filter + Search */}
      <div className="px-5 py-3 border-b border-gray-100 flex flex-wrap gap-3
                      items-center justify-between bg-gray-50">
        <div className="flex gap-2">
          {["ALL", "CREDIT", "DEBIT"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition
                ${filter === f
                  ? f === "CREDIT" ? "bg-green-500 text-white"
                  : f === "DEBIT"  ? "bg-red-500 text-white"
                  : "bg-blue-600 text-white"
                  : "bg-white border border-gray-200 text-gray-500 hover:border-blue-300"
                }`}
            >
              {f === "ALL" ? "🔁 All" : f === "CREDIT" ? "⬇️ Credit" : "⬆️ Debit"}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="🔍 Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-1.5 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-400 w-56"
        />
      </div>

      {paginated.length === 0 ? (
        <div className="p-10 text-center text-gray-400">
          <p className="text-3xl mb-2">🔍</p>
          <p>No transactions found.</p>
        </div>
      ) : (
        <>
          <div className="divide-y divide-gray-50">
            {paginated.map((txn) => {
              // ✅ txnType-based credit/debit detection
              const isCredit = txn.txnType === "DEPOSIT" || txn.txnType === "TRANSFER_CREDIT";
              return (
                <div key={txn.txnId}
                  className="flex items-center justify-between px-5 py-3.5
                             hover:bg-gray-50 transition">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                                    text-lg flex-shrink-0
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
                          day: "2-digit", month: "short",
                          year: "numeric", hour: "2-digit", minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-sm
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

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 py-4
                            border-t border-gray-100">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 rounded-lg text-sm border border-gray-200
                           hover:bg-blue-50 disabled:opacity-40 transition">
                ← Prev
              </button>
              <span className="text-sm text-gray-500">
                Page <span className="font-bold text-blue-600">{page}</span> of {totalPages}
              </span>
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 rounded-lg text-sm border border-gray-200
                           hover:bg-blue-50 disabled:opacity-40 transition">
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TransactionList;