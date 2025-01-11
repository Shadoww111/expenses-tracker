import { useState, useEffect, useCallback } from "react";
import { getExpenses, createExpense, updateExpense, deleteExpense } from "../api/client";
import ExpenseList from "../components/ExpenseList";
import ExpenseForm from "../components/ExpenseForm";
import { Plus, Filter, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const CATEGORIES = ["all","food","transport","entertainment","shopping","bills","health","education","travel","other"];

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [category, setCategory] = useState("all");
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  const fetchExpenses = useCallback(async () => {
    try {
      const params = { page: pagination.page, limit: 20 };
      if (category !== "all") params.category = category;
      const { data } = await getExpenses(params);
      setExpenses(data.expenses);
      setPagination((prev) => ({ ...prev, totalPages: data.pagination?.totalPages || 1 }));
    } catch (error) {
      toast.error("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  }, [category, pagination.page]);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  const handleCreate = async (data) => {
    try { await createExpense(data); toast.success("Expense added!"); setShowForm(false); fetchExpenses(); }
    catch { toast.error("Failed to add expense"); }
  };

  const handleUpdate = async (data) => {
    try { await updateExpense(editingExpense.id, data); toast.success("Expense updated!"); setEditingExpense(null); fetchExpenses(); }
    catch { toast.error("Failed to update expense"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    try { await deleteExpense(id); toast.success("Expense deleted"); fetchExpenses(); }
    catch { toast.error("Failed to delete expense"); }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-green-600" /></div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-gray-500 mt-1">Manage all your expenses</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setEditingExpense(null); }} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
          <Plus className="w-4 h-4" /> Add Expense
        </button>
      </div>
      {(showForm || editingExpense) && <ExpenseForm onSubmit={editingExpense ? handleUpdate : handleCreate} onCancel={() => { setShowForm(false); setEditingExpense(null); }} initialData={editingExpense} />}
      <div className="flex items-center gap-3">
        <Filter className="w-4 h-4 text-gray-400" />
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => { setCategory(cat); setPagination((p) => ({ ...p, page: 1 })); }} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors capitalize ${category === cat ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{cat}</button>
          ))}
        </div>
      </div>
      <ExpenseList expenses={expenses} onEdit={(e) => { setEditingExpense(e); setShowForm(false); }} onDelete={handleDelete} />
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 pt-4">
          <button onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))} disabled={pagination.page === 1} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50">Previous</button>
          <span className="text-sm text-gray-500">Page {pagination.page} of {pagination.totalPages}</span>
          <button onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))} disabled={pagination.page === pagination.totalPages} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50">Next</button>
        </div>
      )}
    </div>
  );
};

export default Expenses;
