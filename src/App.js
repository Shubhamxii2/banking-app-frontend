// src/App.js

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layout
import Navbar  from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Footer  from "./components/layout/Footer";

// Pages
import Dashboard    from "./pages/Dashboard";
import Accounts     from "./pages/Accounts";
import Transactions from "./pages/Transactions";
import Statements   from "./pages/Statements";
import Deposit      from "./pages/Deposit";
import Withdraw     from "./pages/Withdraw";
import Transfer     from "./pages/Transfer";
import FixedDeposits from "./pages/FixedDeposits";
import Profile      from "./pages/Profile";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">

        {/* Top Navbar */}
        <Navbar userName="Shu Baby" />

        {/* Sidebar + Content */}
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 bg-gray-50 overflow-y-auto">
            <Routes>
              <Route path="/"              element={<Dashboard />}     />
              <Route path="/accounts"      element={<Accounts />}      />
              <Route path="/transactions"  element={<Transactions />}  />
              <Route path="/statements"    element={<Statements />}    />
              <Route path="/deposit"       element={<Deposit />}       />
              <Route path="/withdraw"      element={<Withdraw />}      />
              <Route path="/transfer"      element={<Transfer />}      />
              <Route path="/fixed-deposit" element={<FixedDeposits />} />
              <Route path="/profile"       element={<Profile />}       />
            </Routes>
          </main>
        </div>

        {/* Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;