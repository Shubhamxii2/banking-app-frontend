import React, { useState, useEffect } from "react";
import Button from "../common/Button";
import Modal from "../common/Modal";
import { ToastContainer, useToast } from "../ui/Toast";

const STATUS_CONFIG = {
  ACTIVE: { badge: "bg-green-100 text-green-600", dot: "🟢", gradient: "from-blue-600 to-blue-500" },
  MATURED: { badge: "bg-purple-100 text-purple-600", dot: "🟣", gradient: "from-purple-600 to-blue-500" },
  PREMATURELY_CLOSED: { badge: "bg-red-100 text-red-500", dot: "🔴", gradient: "from-gray-500 to-gray-400" },
};

const FDCard = ({ fd, onClosed }) => {
  const [showCloseModal, setShowCloseModal] = useState(false);
  const [closing, setClosing] = useState(false);
  const { toasts, showToast, removeToast } = useToast();

  const config = STATUS_CONFIG[fd?.status] || STATUS_CONFIG.ACTIVE;

  // Dates
  const today = new Date();
  const maturityDate = fd?.maturityDate ? new Date(fd.maturityDate) : null;
  const createdDate = fd?.createdAt ? new Date(fd.createdAt) : null;

  // Days Left
  const daysLeft = maturityDate 
    ? Math.max(0, Math.ceil((maturityDate - today) / (1000 * 60 * 60 * 24))) 
    : 0;

  const isExpired = daysLeft <= 0;

  // Progress Calculation
  let progress = 0;
  if (maturityDate && createdDate) {
    const totalDays = Math.ceil((maturityDate - createdDate) / (1000 * 60 * 60 * 24));
    const elapsedDays = Math.ceil((today - createdDate) / (1000 * 60 * 60 * 24));
    progress = totalDays > 0 ? Math.min(100, Math.max(0, Math.round((elapsedDays / totalDays) * 100))) : 0;
  } else if (maturityDate && fd?.tenureMonths) {
    const approxTotalDays = fd.tenureMonths * 30.44;
    const approxElapsed = approxTotalDays - daysLeft;
    progress = Math.min(100, Math.max(0, Math.round((approxElapsed / approxTotalDays) * 100)));
  }

  // Auto check and mature FD when card loads
  // useEffect(() => {
  //   if (fd?.fdId && fd?.status === "ACTIVE") {
  //     fetch(`http://localhost:1436/fd/check-mature/${fd.fdId}`, { 
  //       method: "PUT" 
  //     });
  //   }
  // }, [fd?.fdId, fd?.status]);

  useEffect(() => {
    if (fd?.fdId && fd?.status === "ACTIVE") {
      fetch(`http://localhost:1436/fd/check-mature/${fd.fdId}`, { 
        method: "PUT" 
      });
    }
  }, [fd?.fdId]);

  const handleClose = async () => {
    setClosing(true);
    try {
      const res = await fetch(`http://localhost:1436/fd/close/${fd.fdId}`, { method: "PUT" });
      const msg = await res.text();

      if (res.ok) {
        showToast("Fixed Deposit closed successfully!", "success");
        setTimeout(() => onClosed?.(fd.fdId), 1200);
      } else {
        showToast(msg || "Failed to close FD", "error");
      }
    } catch {
      showToast("Network error. Check if backend is running.", "error");
    } finally {
      setClosing(false);
      setShowCloseModal(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-200 overflow-hidden border border-blue-50">

        {/* Top Banner */}
        <div className={`bg-gradient-to-r ${config.gradient} text-white p-5`}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-blue-100 text-xs uppercase tracking-widest font-medium">Fixed Deposit</p>
              <p className="text-white font-bold text-lg mt-1">FD #{fd?.fdId}</p>
              <p className="text-blue-200 text-xs mt-0.5">Account: ••••{String(fd?.accountNo).slice(-4)}</p>
            </div>

            <span className={`text-xs px-3 py-1.5 rounded-full font-semibold bg-white bg-opacity-20`}>
              {config.dot} {fd?.status?.replace("_", " ")}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-6">
            <div>
              <p className="text-blue-100 text-xs">Principal Amount</p>
              <p className="text-2xl font-bold mt-1">₹{Number(fd?.principalAmount || 0).toLocaleString("en-IN")}</p>
            </div>
            <div>
              <p className="text-blue-100 text-xs">Maturity Amount</p>
              <p className="text-2xl font-bold mt-1">₹{Number(fd?.maturityAmount || 0).toLocaleString("en-IN")}</p>
            </div>
          </div>
        </div>

        {/* Details Grid with Created At */}
        <div className="px-5 py-5 grid grid-cols-3 gap-4 border-b border-gray-100 text-center">
          <div>
            <p className="text-xs text-gray-400">CREATED ON</p>
            <p className="text-sm font-bold text-blue-600 mt-1">
              {createdDate ? createdDate.toLocaleDateString("en-IN", { 
                day: "2-digit", month: "short", year: "numeric" 
              }) : "N/A"}
            </p>
          </div>
          <div className="border-x border-gray-100">
            <p className="text-xs text-gray-400">INTEREST</p>
            <p className="text-lg font-bold text-blue-600 mt-1">{fd?.interestRate || 0}%</p>
            <p className="text-xs text-gray-400">per annum</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">MATURES ON</p>
            <p className="text-sm font-bold text-blue-600 mt-1">
              {maturityDate ? maturityDate.toLocaleDateString("en-IN", { 
                day: "2-digit", month: "short", year: "numeric" 
              }) : "N/A"}
            </p>
            <p className={`text-xs mt-1 font-medium ${isExpired ? "text-red-500" : "text-gray-500"}`}>
              {isExpired ? "Matured" : `${daysLeft} days left`}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        {fd?.status === "ACTIVE" && (
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Progress</span>
              <span>{progress}% complete</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div 
                className="bg-blue-500 h-2.5 rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="px-5 py-4 flex justify-between items-center">
          <span className={`px-4 py-1 text-xs font-semibold rounded-full ${config.badge}`}>
            {fd?.status?.replace(/_/g, " ")}
          </span>

          {fd?.status === "ACTIVE" && (
            <Button 
              size="sm" 
              variant="danger" 
              onClick={() => setShowCloseModal(true)}
            >
              🔒 Close FD
            </Button>
          )}
        </div>
      </div>

      {/* Close Modal */}
      <Modal
        isOpen={showCloseModal}
        onClose={() => setShowCloseModal(false)}
        title="Close Fixed Deposit"
        onConfirm={handleClose}
        confirmText="Yes, Close FD"
        confirmVariant="danger"
        loading={closing}
      >
        <p>Are you sure you want to close FD #{fd?.fdId}?</p>
      </Modal>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default FDCard;