import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import DashboardCard from "./components/DashboardCard";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import RecentTransactions from "./components/RecentTransactions";
import CategoryChart from "./components/CategoryChart";
import MonthlyChart from "./components/MonthlyChart";
import UploadBill from "./components/UploadBill";

function App() {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-6 space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <DashboardCard
              title="Total Balance"
              amount="50,000"
              type="balance"
            />

            <DashboardCard
              title="Income"
              amount="80,000"
              type="income"
            />

            <DashboardCard
              title="Expenses"
              amount="30,000"
              type="expense"
            />

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <ExpenseForm />

            <RecentTransactions />

          </div>

          <ExpenseTable />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <CategoryChart />

            <MonthlyChart />

          </div>

          <UploadBill />

        </div>

      </div>

    </div>
  );
}

export default App;