// src/pages/Deposit.jsx

import { useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/layout/Header";
import Button from "../components/common/Button";
import { ToastContainer, useToast } from "../components/ui/Toast";

const BASE_URL = "http://localhost:1436";

// ✅ Outside — prevents focus loss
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

const Deposit = () => {
  const location = useLocation();

  const [form, setForm] = useState({
    accountNo:   location.state?.accountNo || "",
    amount:      "",
    description: "",
  });

  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const [result,   setResult]   = useState(null);

  const { toasts, showToast, removeToast } = useToast();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
    setResult(null);
  };

  const validate = () => {
    if (!form.accountNo)            return "Account number is required.";
    if (Number(form.amount) <= 0)   return "Enter a valid amount.";
    return null;
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    setError(null);
    setResult(null);
    try {
      // ✅ POST /deposit with @RequestParam — query string params
      const params = new URLSearchParams({
        accountNo:   form.accountNo,
        amount:      form.amount,
        description: form.description || "Deposit",
      });

      const res  = await fetch(`${BASE_URL}/deposit?${params}`, {
        method: "POST",
      });
      const msg  = await res.text();

      if (!res.ok) {
        showToast(msg || "Deposit failed.", "error");
        return;
      }

      setResult(msg);
      showToast("Deposit successful! 💰", "success");
      setForm({ ...form, amount: "", description: "" });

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
          title="Deposit Money"
          subtitle="Add funds to your account"
          icon="💰"
        />

        <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-50
                        space-y-4">

          <InputField
            label="Account Number"
            name="accountNo"
            type="number"
            placeholder="Enter account number"
            value={form.accountNo}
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
            placeholder="e.g. Salary, Gift, Refund..."
            value={form.description}
            onChange={handleChange}
          />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3
                            text-sm text-red-600 font-medium">
              ⚠️ {error}
            </div>
          )}

          {/* Backend success response */}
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
            onClick={handleSubmit}
          >
            {loading ? "Processing..." : "💰 Deposit Money"}
          </Button>

        </div>

        {/* Info Card */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4
                        text-sm text-blue-700 space-y-1">
          <p className="font-semibold">ℹ️ Deposit Info</p>
          <p>• Deposits are reflected immediately</p>
          <p>• Minimum deposit amount: ₹1</p>
          <p>• Transaction will appear in your statement</p>
        </div>

      </div>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default Deposit;