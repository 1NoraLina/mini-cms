// frontend/src/components/Navbar.jsx

import { Link, useNavigate } from 'react-router-dom';
import { Home, PlusCircle, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    /* CHANGE: Navbar background to a slightly lighter dark blue, white text */
    <nav className="bg-blue-800 text-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2">
            📝 Mini CMS
          </Link>

          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-2 hover:text-blue-200 transition"
            >
              <Home size={20} />
              <span>Home</span>
            </Link>

            {token ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 hover:text-blue-200 transition"
                >
                  <LayoutDashboard size={20} />
                  <span>Dashboard</span>
                </Link>
                <Link
                  to="/create"
                  className="flex items-center gap-2 hover:text-blue-200 transition"
                >
                  <PlusCircle size={20} />
                  <span>Create Post</span>
                </Link>
                <div className="flex items-center gap-4">
                  <span className="text-sm">👋 {username}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;