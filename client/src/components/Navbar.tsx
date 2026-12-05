import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="text-xl font-bold text-emerald-700"
        >
          Wellness Care Tracker
        </Link>

        <div className="flex items-center gap-5">
          <Link
            to="/"
            className="text-sm font-medium text-slate-600 hover:text-emerald-700"
          >
            Home
          </Link>

          <Link
            to="/resources"
            className="text-sm font-medium text-slate-600 hover:text-emerald-700"
          >
            Resources
          </Link>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="text-sm font-medium text-slate-600 hover:text-emerald-700"
              >
                Dashboard
              </Link>

              <Link
                to="/care-plans"
                className="text-sm font-medium text-slate-600 hover:text-emerald-700"
              >
                Care Plans
              </Link>

              <Link
                to="/support-requests"
                className="text-sm font-medium text-slate-600 hover:text-emerald-700"
              >
                Support Requests
              </Link>

              <Link
                to="/bookings"
                className="text-sm font-medium text-slate-600 hover:text-emerald-700"
              >
                Bookings
              </Link>

              <span className="text-sm text-slate-600">
                {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-600 hover:text-emerald-700"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
