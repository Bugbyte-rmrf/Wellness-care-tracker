
import { useEffect, useState } from 'react';
import api from '../api/axios';

interface Booking {
  id: string;
  sessionDate: string;
  notes?: string | null;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  user: {
    id: string;
    name: string;
    email: string;
  };
}

function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      setError('');
      const response = await api.get('/bookings/admin/all');
      setBookings(response.data);
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Could not load bookings.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (
    bookingId: string,
    status: 'CONFIRMED' | 'CANCELLED'
  ) => {
    try {
      setUpdatingId(bookingId);
      setError('');
      setMessage('');

      await api.patch(`/bookings/${bookingId}`, { status });

      setMessage(`Booking status updated to ${status}.`);
      await fetchBookings();
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Could not update booking status.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-600">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="mb-2 text-3xl font-bold text-slate-800">
        Manage Bookings
      </h1>

      <p className="mb-6 text-slate-600">
        View users' bookings and manage their booking status.
      </p>

      {message && (
        <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-800">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-800">
          {error}
        </div>
      )}

      {bookings.length === 0 ? (
        <p className="rounded-lg bg-white p-6 text-slate-600 shadow">
          No bookings have been made yet.
        </p>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">
                    {booking.user.name}
                  </h2>

                  <p className="text-sm text-slate-600">
                    {booking.user.email}
                  </p>

                  <p className="mt-3 text-sm text-slate-700">
                    <strong>Session date:</strong>{' '}
                    {new Date(booking.sessionDate).toLocaleString()}
                  </p>

                  <p className="mt-1 text-sm text-slate-700">
                    <strong>Notes:</strong>{' '}
                    {booking.notes || 'No notes provided'}
                  </p>

                  <p className="mt-2 text-sm">
                    <strong>Status:</strong>{' '}
                    <span
                      className={
                        booking.status === 'CONFIRMED'
                          ? 'font-semibold text-green-700'
                          : booking.status === 'CANCELLED'
                            ? 'font-semibold text-red-700'
                            : 'font-semibold text-amber-700'
                      }
                    >
                      {booking.status}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-start gap-2">
                  {booking.status !== 'CONFIRMED' && (
                    <button
                      onClick={() =>
                        updateStatus(booking.id, 'CONFIRMED')
                      }
                      disabled={updatingId === booking.id}
                      className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      Confirm
                    </button>
                  )}

                  {booking.status !== 'CANCELLED' && (
                    <button
                      onClick={() =>
                        updateStatus(booking.id, 'CANCELLED')
                      }
                      disabled={updatingId === booking.id}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminBookings;
