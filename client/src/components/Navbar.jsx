import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, Wallet, LayoutDashboard, List } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-600">
            <Wallet className="w-6 h-6" />
            ExpenseTracker
          </Link>
          {user && (
            <div className="flex items-center gap-6">
              <Link to="/" className="flex items-center gap-1.5 text-gray-600 hover:text-green-600 transition-colors text-sm font-medium">
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              <Link to="/expenses" className="flex items-center gap-1.5 text-gray-600 hover:text-green-600 transition-colors text-sm font-medium">
                <List className="w-4 h-4" /> Expenses
              </Link>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <span className="text-sm text-gray-500">Hi, <span className="font-medium text-gray-700">{user.username}</span></span>
                <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
