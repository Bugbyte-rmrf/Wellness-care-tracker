
import { useEffect, useState } from 'react';
import api from '../api/axios';

interface Booking {
  id: string;
  sessionDate: string;
  notes: string | null;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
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

  const fetchBookings = async () => {
    const response = await api.get('/bookings/admin/all');
    return response.data as Booking[];
  };

  useEffect(() => {
    let active = true;

    const loadBookings = async () => {
      try {
        const data = await fetchBookings();
        if (active) {
          setBookings(data);
          setError('');
        }
      } catch {
        if (active) {
          setError('Failed to load bookings. Please check your admin access.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadBookings();
    return () => {
      active = false;
    };
  }, []);

  const updateBookingStatus = async (
    id: string,
    status: 'CONFIRMED' | 'CANCELLED',
  ) => {
    try {
      await api.patch(`/bookings/${id}`, { status });

      setMessage(`Booking successfully updated to ${status}.`);
      setError('');

      setBookings(await fetchBookings());
    } catch {
      setError('Failed to update booking status.');
      setMessage('');
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading bookings...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          Admin Booking Management
        </h1>

        <p className="mb-6 text-slate-600">
          View and manage wellness session bookings.
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 rounded-lg bg-green-100 p-4 text-green-700">
            {message}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="rounded-lg bg-white p-6 shadow">
            No bookings found.
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-xl bg-white p-6 shadow"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-800">
                      {booking.user.name}
                    </h2>

                    <p className="text-slate-600">
                      {booking.user.email}
                    </p>

                    <p className="mt-3 text-slate-700">
                      Session:{' '}
                      {new Date(booking.sessionDate).toLocaleString()}
                    </p>

                    <p className="mt-1 text-slate-700">
                      Notes: {booking.notes || 'No notes provided'}
                    </p>

                    <p className="mt-2">
                      Status:{' '}
                      <span className="font-semibold">
                        {booking.status}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {booking.status === 'PENDING' && (
                      <button
                        onClick={() =>
                          updateBookingStatus(booking.id, 'CONFIRMED')
                        }
                        className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                      >
                        Confirm
                      </button>
                    )}

                    {booking.status !== 'CANCELLED' && (
                      <button
                        onClick={() =>
                          updateBookingStatus(booking.id, 'CANCELLED')
                        }
                        className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminBookings;
