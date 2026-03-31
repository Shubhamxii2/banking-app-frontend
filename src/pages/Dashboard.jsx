import AccountOverview from "../components/dashboard/AccountOverview";
import QuickActions from "../components/dashboard/QuickActions";

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome back, Shu Baby 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Here's what's happening with your accounts today.
        </p>
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Account Overview + Balance Cards */}
      <AccountOverview />

    </div>
  );
};

export default Dashboard;