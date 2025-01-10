import { Pencil, Trash2 } from "lucide-react";

const CATEGORY_CONFIG = {
  food: { emoji: "🍕", color: "bg-orange-100 text-orange-700" },
  transport: { emoji: "🚗", color: "bg-blue-100 text-blue-700" },
  entertainment: { emoji: "🎬", color: "bg-purple-100 text-purple-700" },
  shopping: { emoji: "🛍️", color: "bg-pink-100 text-pink-700" },
  bills: { emoji: "📄", color: "bg-yellow-100 text-yellow-700" },
  health: { emoji: "🏥", color: "bg-red-100 text-red-700" },
  education: { emoji: "📚", color: "bg-indigo-100 text-indigo-700" },
  travel: { emoji: "✈️", color: "bg-teal-100 text-teal-700" },
  other: { emoji: "📦", color: "bg-gray-100 text-gray-700" },
};

const ExpenseList = ({ expenses, onEdit, onDelete }) => {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No expenses yet</p>
        <p className="text-sm mt-1">Add your first expense to get started!</p>
      </div>
    );
  }

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="space-y-3">
      {expenses.map((expense) => {
        const cat = CATEGORY_CONFIG[expense.category] || CATEGORY_CONFIG.other;
        return (
          <div key={expense.id} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
            <div className="flex items-center gap-3">
              <span className={`text-2xl w-10 h-10 flex items-center justify-center rounded-lg ${cat.color}`}>{cat.emoji}</span>
              <div>
                <p className="font-medium text-gray-900">{expense.title}</p>
                <p className="text-sm text-gray-500">{formatDate(expense.date)}{expense.notes && ` · ${expense.notes}`}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-semibold text-gray-900 text-lg">${parseFloat(expense.amount).toFixed(2)}</span>
              <div className="flex gap-1">
                <button onClick={() => onEdit(expense)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => onDelete(expense.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ExpenseList;
