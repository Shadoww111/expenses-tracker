import { DollarSign, TrendingUp, Receipt, ArrowDown } from "lucide-react";

const StatsCards = ({ stats }) => {
  const cards = [
    { title: "Total Spent", value: `$${stats.total?.toFixed(2) || "0.00"}`, icon: DollarSign, color: "text-green-600 bg-green-100" },
    { title: "Average Expense", value: `$${stats.average?.toFixed(2) || "0.00"}`, icon: TrendingUp, color: "text-blue-600 bg-blue-100" },
    { title: "Total Transactions", value: stats.count || 0, icon: Receipt, color: "text-purple-600 bg-purple-100" },
    { title: "Top Category", value: stats.byCategory?.[0]?.category || "N/A", icon: ArrowDown, color: "text-orange-600 bg-orange-100" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.title} className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{card.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1 capitalize">{card.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${card.color}`}><card.icon className="w-5 h-5" /></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
