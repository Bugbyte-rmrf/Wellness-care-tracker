
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminDashboard() {
  const { user } = useAuth();

  const adminSections = [
    {
      title: 'Manage Resources',
      description: 'Create, update and delete wellness resources.',
      link: '/admin/resources',
      button: 'Manage Resources',
    },
    {
      title: 'Support Requests',
      description: 'Review user support requests and update their status.',
      link: '/admin/support-requests',
      button: 'View Support Requests',
    },
    {
      title: 'Manage Bookings',
      description: 'Review bookings and manage their confirmation status.',
      link: '/admin/bookings',
      button: 'Manage Bookings',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Administration
          </p>

          <h1 className="text-3xl font-bold text-slate-800">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-slate-600">
            Welcome, {user?.name}. Manage the Wellness Care Tracker platform
            from here.
          </p>
        </div>

        <div className="mb-8 rounded-xl border border-blue-100 bg-blue-50 p-5">
          <h2 className="font-semibold text-slate-800">
            Administrator Account
          </h2>

          <p className="mt-1 text-sm text-slate-600">
            Name: {user?.name}
          </p>

          <p className="text-sm text-slate-600">
            Email: {user?.email}
          </p>

          <p className="text-sm text-slate-600">
            Role: {user?.role}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {adminSections.map((section) => (
            <div
              key={section.title}
              className="rounded-xl bg-white p-6 shadow-sm"
            >
              <h2 className="mb-3 text-xl font-semibold text-slate-800">
                {section.title}
              </h2>

              <p className="mb-6 text-sm leading-6 text-slate-600">
                {section.description}
              </p>

              <Link
                to={section.link}
                className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                {section.button}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
