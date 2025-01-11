import { useState, useEffect } from "react";
import { getStats, getExpenses } from "../api/client";
import StatsCards from "../components/StatsCards";
import Charts from "../components/Charts";
import ExpenseList from "../components/ExpenseList";
import { Loader2 } from "lucide-react";

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [recentExpenses, setRecentExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [statsRes, expensesRes] = await Promise.all([
        getStats(),
        getExpenses({ limit: 5, sort: "date", order: "DESC" }),
      ]);
      setStats(statsRes.data);
      setRecentExpenses(expensesRes.data.expenses);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-green-600" /></div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your spending</p>
      </div>
      <StatsCards stats={stats} />
      <Charts stats={stats} />
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Expenses</h2>
        <ExpenseList expenses={recentExpenses} onEdit={() => {}} onDelete={() => {}} />
      </div>
    </div>
  );
};

export default Dashboard;
