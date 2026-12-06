import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="text-xl font-bold">
          Wellness Care Tracker
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link to="/" className="hover:text-blue-200">
            Home
          </Link>

          <Link to="/resources" className="hover:text-blue-200">
            Resources
          </Link>

          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-blue-200">
                Dashboard
              </Link>

              <Link to="/care-plans" className="hover:text-blue-200">
                Care Plans
              </Link>

              <Link to="/support-requests" className="hover:text-blue-200">
                Support
              </Link>

              <Link to="/bookings" className="hover:text-blue-200">
                Bookings
              </Link>

              {user.role === 'ADMIN' && (
                <Link to="/admin" className="hover:text-blue-200">
                  Admin Dashboard
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="rounded-lg bg-white px-3 py-2 text-blue-700 hover:bg-blue-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200">
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-white px-3 py-2 text-blue-700 hover:bg-blue-100"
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
