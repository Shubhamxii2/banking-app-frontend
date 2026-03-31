// src/components/fd/FixedDepositForm.jsx

import { useState } from "react";
import Button from "../common/Button";
import { ToastContainer, useToast } from "../ui/Toast";

const BASE_URL = "http://localhost:1436";

const TENURE_OPTIONS = [1, 3, 6, 9, 12, 18, 24, 36, 60];

// ── Moved outside to avoid focus loss bug ─────────────────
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

const FixedDepositForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    accountNo:       "",
    principalAmount: "",
    tenureMonths:    12,
  });

  const [preview,  setPreview]  = useState(null);  // calculated values
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);

  const { toasts, showToast, removeToast } = useToast();

  const RATE = 7.0; // matches your backend constant

  const handleChange = (e) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    setError(null);
    calculatePreview(updated);
  };

  const handleTenureSelect = (months) => {
    const updated = { ...form, tenureMonths: months };
    setForm(updated);
    calculatePreview(updated);
  };

  // Live preview calculation — matches your backend formula
  const calculatePreview = ({ principalAmount, tenureMonths }) => {
    const p = parseFloat(principalAmount);
    const t = parseInt(tenureMonths);
    if (!p || !t || p <= 0 || t < 1) { setPreview(null); return; }

    const interest      = (p * RATE * t) / 1200;
    const maturityAmt   = p + interest;
    const maturityDate  = new Date();
    maturityDate.setMonth(maturityDate.getMonth() + t);

    setPreview({
      interest:     interest.toFixed(2),
      maturityAmt:  maturityAmt.toFixed(2),
      maturityDate: maturityDate.toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric",
      }),
    });
  };

  const validate = () => {
    if (!form.accountNo)                          return "Account number is required.";
    if (!form.principalAmount || form.principalAmount <= 0)
                                                  return "Enter a valid principal amount.";
    if (Number(form.principalAmount) < 1000)      return "Minimum FD amount is ₹1,000.";
    if (!form.tenureMonths || form.tenureMonths < 1)
                                                  return "Select a valid tenure.";
    return null;
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    setError(null);
    try {
      // 🔌 Your actual backend call:
      const res = await fetch(`${BASE_URL}/create-fd`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accountNo:       Number(form.accountNo),
          principalAmount: Number(form.principalAmount),
          tenureMonths:    Number(form.tenureMonths),
        }),
      });

      const data = await res.text();

      if (!res.ok) {
        showToast(data || "Failed to create FD.", "error");
        return;
      }

      showToast("Fixed Deposit created successfully! 🎉", "success");
      setForm({ accountNo: "", principalAmount: "", tenureMonths: 12 });
      setPreview(null);
      onSuccess?.();

    } catch {
      showToast("Network error. Check if backend is running.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-50">

        {/* Form Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 bg-blue-100 text-blue-600 text-2xl
                          rounded-xl flex items-center justify-center">
            📈
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">Open Fixed Deposit</h3>
            <p className="text-sm text-gray-400">
              Current interest rate: {" "}
              <span className="text-blue-600 font-semibold">{RATE}% p.a.</span>
            </p>
          </div>
        </div>

        <div className="space-y-5">

          {/* Account No + Principal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Account Number"
              name="accountNo"
              type="number"
              placeholder="Enter account number"
              value={form.accountNo}
              onChange={handleChange}
            />
            <InputField
              label="Principal Amount"
              name="principalAmount"
              type="number"
              placeholder="Minimum ₹1,000"
              value={form.principalAmount}
              onChange={handleChange}
              prefix="₹"
            />
          </div>

          {/* Tenure Quick Select */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Tenure (Months)
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {TENURE_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleTenureSelect(m)}
                  className={`py-2 rounded-xl text-sm font-semibold
                              border-2 transition duration-150
                    ${form.tenureMonths === m
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-gray-200 text-gray-600 hover:border-blue-300"
                    }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1.5">
              Selected: <span className="text-blue-600 font-semibold">
                {form.tenureMonths} months
              </span>
            </p>
          </div>

          {/* Live Preview Card */}
          {preview && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
              <p className="text-sm font-semibold text-blue-700">
                📊 FD Preview (Estimated)
              </p>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xs text-gray-500">Interest Earned</p>
                  <p className="text-base font-bold text-green-600 mt-1">
                    +₹{Number(preview.interest).toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="border-x border-blue-200">
                  <p className="text-xs text-gray-500">Maturity Amount</p>
                  <p className="text-base font-bold text-blue-700 mt-1">
                    ₹{Number(preview.maturityAmt).toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Maturity Date</p>
                  <p className="text-sm font-bold text-blue-700 mt-1">
                    {preview.maturityDate}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4
                            py-3 text-sm text-red-600 font-medium">
              ⚠️ {error}
            </div>
          )}

          {/* Submit */}
          <Button
            variant="primary"
            fullWidth
            loading={loading}
            onClick={handleSubmit}
          >
            {loading ? "Creating FD..." : "Create Fixed Deposit"}
          </Button>

        </div>
      </div>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default FixedDepositForm;