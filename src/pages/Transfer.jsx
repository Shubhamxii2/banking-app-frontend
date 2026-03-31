// src/pages/Transfer.jsx

import { useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/layout/Header";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import { ToastContainer, useToast } from "../components/ui/Toast";

const BASE_URL = "http://localhost:1436";

const InputField = ({ label, name, type = "text", placeholder, value, onChange, prefix }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <div className="relative">
      {prefix && (
        <span className="absolute left-4 top-1/2 -translate-y-1/2
                         text-gray-400 font-semibold">{prefix}</span>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full border border-gray-200 rounded-xl py-2.5 text-sm
                   focus:outline-none focus:ring-2 focus:ring-blue-400
                   focus:border-transparent transition
                   ${prefix ? "pl-8 pr-4" : "px-4"}`}
      />
    </div>
  </div>
);

const Transfer = () => {
  const location = useLocation();

  const [form, setForm] = useState({
    fromAccNo:   location.state?.accountNo || "",
    toAccNo:     "",
    amount:      "",
    description: "",
  });

  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState(null);
  const [result,      setResult]      = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const { toasts, showToast, removeToast } = useToast();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
    setResult(null);
  };

  const validate = () => {
    if (!form.fromAccNo)                    return "Source account number is required.";
    if (!form.toAccNo)                      return "Destination account number is required.";
    if (form.fromAccNo === form.toAccNo)    return "Source and destination cannot be the same.";
    if (Number(form.amount) <= 0)           return "Enter a valid amount.";
    return null;
  };

  const handlePreSubmit = () => {
    const err = validate();
    if (err) { setError(err); return; }
    setShowConfirm(true); // show confirmation modal first
  };

  const handleConfirmedTransfer = async () => {
    setShowConfirm(false);
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      // ✅ POST /transfer with @RequestParam
      const params = new URLSearchParams({
        fromAccNo:   form.fromAccNo,
        toAccNo:     form.toAccNo,
        amount:      form.amount,
        description: form.description || "Fund Transfer",
      });

      const res = await fetch(`${BASE_URL}/transfer?${params}`, {
        method: "POST",
      });
      const msg = await res.text();

      if (!res.ok) {
        showToast(msg || "Transfer failed.", "error");
        return;
      }

      setResult(msg);
      showToast("Transfer successful! 🔄", "success");
      setForm({ ...form, toAccNo: "", amount: "", description: "" });

    } catch {
      showToast("Network error. Check if backend is running.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="p-6 max-w-xl mx-auto space-y-6">

        <Header
          title="Fund Transfer"
          subtitle="Transfer money between accounts"
          icon="🔄"
        />

        <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-50
                        space-y-4">

          <InputField
            label="From Account Number"
            name="fromAccNo"
            type="number"
            placeholder="Your account number"
            value={form.fromAccNo}
            onChange={handleChange}
          />

          {/* Arrow */}
          <div className="flex justify-center text-2xl text-blue-400">⬇️</div>

          <InputField
            label="To Account Number"
            name="toAccNo"
            type="number"
            placeholder="Recipient account number"
            value={form.toAccNo}
            onChange={handleChange}
          />

          <InputField
            label="Amount"
            name="amount"
            type="number"
            placeholder="Enter amount"
            value={form.amount}
            onChange={handleChange}
            prefix="₹"
          />

          <InputField
            label="Description (Optional)"
            name="description"
            placeholder="e.g. Rent, EMI, Gift..."
            value={form.description}
            onChange={handleChange}
          />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3
                            text-sm text-red-600 font-medium">
              ⚠️ {error}
            </div>
          )}

          {result && (
            <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3
                            text-sm text-green-700 font-medium whitespace-pre-line">
              {result}
            </div>
          )}

          <Button
            variant="primary"
            fullWidth
            loading={loading}
            onClick={handlePreSubmit}
          >
            {loading ? "Transferring..." : "🔄 Transfer Money"}
          </Button>

        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4
                        text-sm text-blue-700 space-y-1">
          <p className="font-semibold">ℹ️ Transfer Info</p>
          <p>• Transfers are instant and irreversible</p>
          <p>• Ensure the recipient account number is correct</p>
          <p>• Both accounts will receive transaction records</p>
        </div>

      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        title="Confirm Transfer"
        onConfirm={handleConfirmedTransfer}
        confirmText="Yes, Transfer"
        confirmVariant="primary"
      >
        <div className="space-y-3">
          <p className="text-gray-600">Please confirm your transfer details:</p>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2
                          text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">From Account</span>
              <span className="font-semibold text-gray-800">{form.fromAccNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">To Account</span>
              <span className="font-semibold text-gray-800">{form.toAccNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Amount</span>
              <span className="font-bold text-blue-700 text-base">
                ₹{Number(form.amount).toLocaleString("en-IN")}
              </span>
            </div>
            {form.description && (
              <div className="flex justify-between">
                <span className="text-gray-500">Note</span>
                <span className="font-medium text-gray-700">{form.description}</span>
              </div>
            )}
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3
                          text-sm text-yellow-700">
            ⚠️ Transfers cannot be reversed once confirmed.
          </div>
        </div>
      </Modal>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default Transfer;