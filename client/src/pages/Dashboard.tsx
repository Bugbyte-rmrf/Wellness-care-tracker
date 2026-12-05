
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <main className="p-8 text-center">
        <p className="text-slate-600">Loading your dashboard...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
        <section className="rounded-xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Login Required
          </h1>

          <p className="mt-3 text-slate-600">
            Please login to view your dashboard.
          </p>

          <Link
            to="/login"
            className="mt-6 inline-block rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            Go to Login
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-emerald-700">
              Welcome, {user.name}!
            </h1>

            <p className="mt-2 text-slate-600">
              Your personal wellness dashboard.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Your Account
          </h2>

          <p className="mt-4 text-slate-600">
            <strong>Name:</strong> {user.name}
          </p>

          <p className="mt-2 text-slate-600">
            <strong>Email:</strong> {user.email}
          </p>

          <p className="mt-2 text-slate-600">
            <strong>Role:</strong> {user.role}
          </p>
        </section>

        <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Your Wellness Journey
          </h2>

          <p className="mt-3 text-slate-600">
            Your care plans, bookings, and support requests will be available here.
          </p>
        </section>
      </div>
    </main>
  );
}

export default Dashboard;

