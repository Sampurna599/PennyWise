import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react";

import DashboardCard from "../components/dashboard/DashboardCard";
import MonthlyChart from "../components/charts/MonthlyChart";
import CategoryChart from "../components/charts/CategoryChart";
import RecentTransactions from "../components/dashboard/RecentTransactions";


function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Page Header */}

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Here's an overview of your finances.
        </p>
      </div>

      {/* Statistic Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <DashboardCard
          title="Total Balance"
          amount="₹24,500"
          icon={<Wallet size={22} />}
          trend="12.5%"
          trendType="up"
        />

        <DashboardCard
          title="Total Income"
          amount="₹35,000"
          icon={<TrendingUp size={22} />}
          trend="8.2%"
          trendType="up"
        />

        <DashboardCard
          title="Total Expenses"
          amount="₹10,500"
          icon={<TrendingDown size={22} />}
          trend="4.6%"
          trendType="down"
        />

        <DashboardCard
          title="Total Savings"
          amount="₹24,500"
          icon={<PiggyBank size={22} />}
          trend="10.4%"
          trendType="up"
        />

      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <MonthlyChart />

        <CategoryChart />

      </div>
      {/* Recent Transactions */}

        <RecentTransactions />
      

    </div>
    
  );
}

export default Dashboard;