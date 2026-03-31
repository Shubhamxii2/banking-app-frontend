// src/pages/Accounts.jsx

import { useState } from "react";
import Header from "../components/layout/Header";
import AccountList from "../components/accounts/AccountList";
import CreateAccountForm from "../components/accounts/CreateAccountForm";
import Button from "../components/common/Button";

const Accounts = () => {
  const [showForm, setShowForm] = useState(false);
  // Key trick: changing key forces AccountList to re-mount = re-fetch
  const [listKey, setListKey]   = useState(0);

  const handleAccountCreated = () => {
    setShowForm(false);
    setListKey((prev) => prev + 1); // refresh list
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* Page Header */}
      <Header
        title="My Accounts"
        subtitle="Manage all your bank accounts"
        icon="🏦"
        actions={
          <Button
            variant={showForm ? "ghost" : "primary"}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "✕ Cancel" : "+ Open New Account"}
          </Button>
        }
      />

      {/* Create Form — toggled */}
      {showForm && (
        <CreateAccountForm onSuccess={handleAccountCreated} />
      )}

      {/* Account List */}
      <AccountList key={listKey} />

    </div>
  );
};

export default Accounts;