// src/components/accounts/CreateAccountForm.jsx

import { useState } from "react";
import Button from "../common/Button";
import { ToastContainer, useToast } from "../ui/Toast";

const BASE_URL = "http://localhost:1436";

const ACCOUNT_TYPES = [
  { value: "SAVINGS", label: "🏦 Savings", desc: "Best for personal savings" },
  { value: "CURRENT", label: "🏢 Current", desc: "Best for businesses"       },
  { value: "SALARY",  label: "💼 Salary",  desc: "Best for salary credit"    },
];

// ✅ Outside component — prevents focus loss bug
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

const CreateAccountForm = ({ onSuccess }) => {

  // ✅ Only 3 fields — matches backend Account model
  const [form, setForm] = useState({
    name:    "",
    type:    "SAVINGS",
    balance: "",
  });

  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const { toasts, showToast, removeToast } = useToast();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const validate = () => {
    if (!form.name.trim())           return "Account holder name is required.";
    if (Number(form.balance) < 500)  return "Minimum initial deposit is ₹500.";
    return null;
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    setError(null);

    try {
      // ✅ POST /account with correct fields
      const res = await fetch(`${BASE_URL}/account`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:    form.name,
          type:    form.type,
          balance: Number(form.balance),
        }),
      });

      const msg = await res.text();

      if (!res.ok) {
        showToast(msg || "Failed to create account.", "error");
        return;
      }

      showToast(`✅ Account created for ${form.name}!`, "success");
      setForm({ name: "", type: "SAVINGS", balance: "" });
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

        <h3 className="text-lg font-bold text-gray-800 mb-1">Open New Account</h3>
        <p className="text-sm text-gray-400 mb-6">
          Fill in the details to create your account
        </p>

        <div className="space-y-4">

          {/* Account Holder Name */}
          <InputField
            label="Account Holder Name"
            name="name"
            placeholder="e.g. Shu Baby"
            value={form.name}
            onChange={handleChange}
          />

          {/* Account Type */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Account Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ACCOUNT_TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setForm({ ...form, type: t.value })}
                  className={`p-3 rounded-xl border-2 text-left transition duration-150
                    ${form.type === t.value
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300"}`}
                >
                  <p className="text-sm font-semibold text-gray-800">{t.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{t.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Initial Balance */}
          <InputField
            label="Initial Deposit Amount"
            name="balance"
            type="number"
            placeholder="Minimum ₹500"
            value={form.balance}
            onChange={handleChange}
            prefix="₹"
          />
          <p className="text-xs text-gray-400 -mt-2">
            Minimum: ₹500 for Savings · ₹1000 for Current
          </p>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3
                            text-sm text-red-600 font-medium">
              ⚠️ {error}
            </div>
          )}

          <Button variant="primary" fullWidth loading={loading} onClick={handleSubmit}>
            {loading ? "Creating Account..." : "Create Account"}
          </Button>

        </div>
      </div>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default CreateAccountForm;