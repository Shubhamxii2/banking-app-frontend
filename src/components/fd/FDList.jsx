// src/components/fd/FDList.jsx

import { useState, useEffect } from "react";
import FDCard from "./FDCard";
import LoadingSpinner from "../common/LoadingSpinner";

const BASE_URL = "http://localhost:1436";

// 🧪 Dummy data
const DUMMY_FDS = [
  {
    fdId:            1,
    accountNo:       1234567890,
    principalAmount: 50000,
    maturityAmount:  52916.67,
    interestRate:    7.0,
    tenureMonths:    10,
    maturityDate:    "2026-01-25",
    status:          "ACTIVE",
    createdAt:       "2025-03-25",
  },
  {
    fdId:            2,
    accountNo:       1234567890,
    principalAmount: 100000,
    maturityAmount:  107000,
    interestRate:    7.0,
    tenureMonths:    12,
    maturityDate:    "2026-03-25",
    status:          "ACTIVE",
    createdAt:       "2025-03-25",
  },
  {
    fdId:            3,
    accountNo:       9876543210,
    principalAmount: 25000,
    maturityAmount:  26312.5,
    interestRate:    7.0,
    tenureMonths:    9,
    maturityDate:    "2024-12-01",
    status:          "MATURED",
    createdAt:       "2024-03-01",
  },
];

// ── Filter Tabs ────────────────────────────────────────────
const FILTERS = ["ALL", "ACTIVE", "MATURED", "PREMATURELY_CLOSED"];

const FDList = () => {
  const [fds,      setFds]      = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);
  const [filter,   setFilter]   = useState("ALL");

  const fetchFDs = async () => {
    setLoading(true);
    setError(null);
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

  useEffect(() => { fetchFDs(); }, []);

  // Remove FD from list after close
  const handleFDClosed = (closedId) => {
    fetchFDs();
  };

  // Filtered list
  const displayed = filter === "ALL"
    ? fds
    : fds.filter((fd) => fd.status === filter);

  // Summary counts
  const counts = {
    ALL:                 fds.length,
    ACTIVE:              fds.filter((f) => f.status === "ACTIVE").length,
    MATURED:             fds.filter((f) => f.status === "MATURED").length,
    PREMATURELY_CLOSED:  fds.filter((f) => f.status === "PREMATURELY_CLOSED").length,
  };

  const filterLabels = {
    ALL:                "🔁 All",
    ACTIVE:             "🟢 Active",
    MATURED:            "🟣 Matured",
    PREMATURELY_CLOSED: "🔴 Closed",
  };

  // ── Render States ─────────────────────────────────────────
  if (loading) return <LoadingSpinner fullPage message="Loading your FDs..." />;

  if (error) return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
      <p className="text-red-500 font-medium">{error}</p>
      <button
        onClick={fetchFDs}
        className="mt-3 text-sm text-blue-600 hover:underline"
      >
        🔄 Try Again
      </button>
    </div>
  );

  return (
    <div className="space-y-4">

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {FILTERS.map((f) => (
          <div
            key={f}
            className={`rounded-xl p-3 text-center border cursor-pointer
                        transition duration-150
              ${filter === f
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-blue-100 hover:border-blue-300"
              }`}
            onClick={() => setFilter(f)}
          >
            <p className={`text-2xl font-bold
              ${filter === f ? "text-white" : "text-blue-600"}`}>
              {counts[f]}
            </p>
            <p className={`text-xs mt-0.5 font-medium
              ${filter === f ? "text-blue-100" : "text-gray-400"}`}>
              {filterLabels[f]}
            </p>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {displayed.length === 0 ? (
        <div className="bg-blue-50 border border-blue-100 rounded-2xl
                        p-10 text-center text-gray-500">
          <p className="text-4xl mb-3">📈</p>
          <p className="font-semibold text-gray-700">No FDs found</p>
          <p className="text-sm mt-1">
            {filter === "ALL"
              ? "Create your first Fixed Deposit!"
              : `No ${filterLabels[filter]} FDs found.`}
          </p>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 font-medium">
            Showing{" "}
            <span className="text-blue-600 font-bold">{displayed.length}</span>{" "}
            FD{displayed.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {displayed.map((fd) => (
              <FDCard
                key={fd.fdId}
                fd={fd}
                onClosed={handleFDClosed}
              />
            ))}
          </div>
        </>
      )}

    </div>
  );
};

export default FDList;