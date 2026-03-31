// src/pages/Profile.jsx

import { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { ToastContainer, useToast } from "../components/ui/Toast";

const BASE_URL = "http://localhost:1436";

const InputField = ({ label, name, type = "text", placeholder, value, onChange }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-400
                 focus:border-transparent transition"
    />
  </div>
);

const Profile = () => {
  const [accounts, setAccounts] = useState([]);
  const [selected, setSelected] = useState(null); // selected account to view/edit
  const [form,     setForm]     = useState({ name: "", type: "" });
  const [loading,  setLoading]  = useState(true);
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState(null);

  const { toasts, showToast, removeToast } = useToast();

  // ── Fetch all accounts on load ─────────────────────────────
  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const res  = await fetch(`${BASE_URL}/accounts`);
        const data = await res.json();
        setAccounts(data);
        if (data.length > 0) {
          setSelected(data[0]);
          setForm({ name: data[0].name, type: data[0].type });
        }
      } catch {
        setError("Failed to load account details.");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleSelect = (acc) => {
    setSelected(acc);
    setForm({ name: acc.name, type: acc.type, status: acc.status ?? acc.status });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    if (!form.name.trim()) { showToast("Name cannot be empty.", "error"); return; }
    // body: JSON.stringify({
    //   name:      form.name,
    //   type:      form.type,
    //   balance:   selected.balance,
    //   status: form.status,   // ✅ add this
    // }),

    setSaving(true);
    try {
      // ✅ PUT /account/{accountNo}
      const res = await fetch(`${BASE_URL}/account/${selected.accountNo}`, {
        method:  "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:    form.name,
          type:    form.type,
          balance: selected.balance, // keep balance unchanged
        }),
      });
      const msg = await res.text();

      if (!res.ok) { showToast(msg || "Update failed.", "error"); return; }

      // Update local list
      setAccounts((prev) =>
        prev.map((a) =>
          a.accountNo === selected.accountNo
            ? { ...a, name: form.name, type: form.type }
            : a
        )
      );
      setSelected({ ...selected, name: form.name, type: form.type });
      showToast("Account updated successfully! ✅", "success");

    } catch {
      showToast("Network error. Check if backend is running.", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage message="Loading profile..." />;

  if (error) return (
    <div className="p-6">
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
        <p className="text-red-500">{error}</p>
      </div>
    </div>
  );

  return (
    <>
      <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

        <Header
          title="Profile"
          subtitle="View and update your account details"
          icon="👤"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left — Account Selector */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-blue-50
                          space-y-3">
            <h3 className="text-sm font-bold text-gray-600 uppercase tracking-wide">
              Your Accounts
            </h3>
            {accounts.map((acc) => (
              <button
                key={acc.accountNo}
                onClick={() => handleSelect(acc)}
                className={`w-full text-left p-3 rounded-xl border-2 transition
                  ${selected?.accountNo === acc.accountNo
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-100 hover:border-blue-200"}`}
              >
                <p className="text-sm font-semibold text-gray-800">{acc.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {acc.type} · ••••{String(acc.accountNo).slice(-4)}
                </p>
                <span className={`text-xs font-medium mt-1 inline-block
                  ${acc.status === "WORKING"
                    ? "text-green-600"
                    : "text-red-500"}`}>
                  ● {acc.status}
                </span>
              </button>
            ))}
          </div>

          {/* Right — Account Details + Edit */}
          {selected && (
            <div className="lg:col-span-2 space-y-4">

              {/* Info Card */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500
                              text-white rounded-2xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-blue-200 text-xs uppercase tracking-widest">
                      Account Details
                    </p>
                    <p className="text-2xl font-bold mt-1">{selected.name}</p>
                    <p className="text-blue-200 text-sm mt-0.5">
                      {selected.type} Account
                    </p>
                  </div>
                  <div className="text-4xl">👤</div>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-blue-100 text-xs">Account Number</p>
                    <p className="font-mono font-semibold mt-0.5">
                      {selected.accountNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-100 text-xs">Balance</p>
                    <p className="font-bold text-lg mt-0.5">
                      ₹{selected.balance?.toLocaleString("en-IN", {
                        minimumFractionDigits: 2
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-100 text-xs">Status</p>
                    <p className="font-semibold mt-0.5">{selected.status}</p>
                  </div>
                </div>
              </div>

              {/* Edit Form */}
              <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-50
                              space-y-4">
                <h3 className="text-base font-bold text-gray-800">
                  ✏️ Update Account Details
                </h3>
                <p className="text-xs text-gray-400">
                  Note: Only name and account type can be updated.
                </p>

                <InputField
                  label="Account Holder Name"
                  name="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={handleChange}
                />

                {/* Account Type */}
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Account Type
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["SAVINGS", "CURRENT", "SALARY"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setForm({ ...form, type: t })}
                        className={`p-2.5 rounded-xl border-2 text-sm font-semibold
                                    transition duration-150
                          ${form.type === t
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 text-gray-500 hover:border-blue-300"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Account Status
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { value: "WORKING", color: "border-green-500 bg-green-50 text-green-700"  },
                      { value: "BLOCKED", color: "border-yellow-500 bg-yellow-50 text-yellow-700" },
                      { value: "FROZEN",  color: "border-blue-500 bg-blue-50 text-blue-700"    },
                      { value: "CLOSED",  color: "border-red-500 bg-red-50 text-red-700"       },
                    ].map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => setForm({ ...form, status: s.value })}
                        className={`p-2.5 rounded-xl border-2 text-sm font-semibold transition
                          ${form.status === s.value
                            ? s.color
                            : "border-gray-200 text-gray-400 hover:border-gray-300"}`}
                      >
                        {s.value}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  variant="primary"
                  fullWidth
                  loading={saving}
                  onClick={handleUpdate}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>

            </div>
          )}
        </div>
      </div>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default Profile;