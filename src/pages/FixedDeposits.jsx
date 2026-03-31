// src/pages/FixedDeposits.jsx

import { useState } from "react";
import Header from "../components/layout/Header";
import FixedDepositForm from "../components/fd/FixedDepositForm";
import FDList from "../components/fd/FDList";
import Button from "../components/common/Button";

const FixedDeposits = () => {
  const [showForm, setShowForm] = useState(false);
  const [listKey,  setListKey]  = useState(0);

  const handleFDCreated = () => {
    setShowForm(false);
    setListKey((prev) => prev + 1); // refresh FDList
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      <Header
        title="Fixed Deposits"
        subtitle="Grow your savings with assured returns"
        icon="📈"
        actions={
          <Button
            variant={showForm ? "ghost" : "primary"}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "✕ Cancel" : "+ Open New FD"}
          </Button>
        }
      />

      {showForm && (
        <FixedDepositForm onSuccess={handleFDCreated} />
      )}

      <FDList key={listKey} />

    </div>
  );
};

export default FixedDeposits;