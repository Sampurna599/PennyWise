import DashboardCard from "../components/dashboard/DashboardCard";

import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  PiggyBank,
} from "lucide-react";

function Dashboard() {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-2">
        Good Evening 👋
      </h1>

      <p className="text-gray-500 mb-10">
        Welcome back to PennyWise.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <DashboardCard
          title="Total Balance"
          value="₹25,420"
          change="+12%"
          color="#6D5DFC"
          icon={<Wallet color="#6D5DFC" size={30} />}
        />

        <DashboardCard
          title="Income"
          value="₹62,000"
          change="+8%"
          color="#2ECC71"
          icon={<ArrowUpCircle color="#2ECC71" size={30} />}
        />

        <DashboardCard
          title="Expenses"
          value="₹36,580"
          change="-6%"
          color="#FF6B6B"
          icon={<ArrowDownCircle color="#FF6B6B" size={30} />}
        />

        <DashboardCard
          title="Savings"
          value="₹25,420"
          change="+18%"
          color="#F4B400"
          icon={<PiggyBank color="#F4B400" size={30} />}
        />

      </div>

    </div>
  );
}

export default Dashboard;