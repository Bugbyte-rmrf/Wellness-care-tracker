
import { useEffect, useState, type FormEvent } from 'react';
import axios from 'axios';
import api from '../api/axios';

interface Booking {
  id: string;
  sessionDate: string;
  notes: string | null;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
}

function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [sessionDate, setSessionDate] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchBookings = async () => {
    const response = await api.get('/bookings');
    return response.data as Booking[];
  };

  useEffect(() => {
    let active = true;

    const loadBookings = async () => {
      try {
        const data = await fetchBookings();
        if (active) setBookings(data);
      } catch {
        if (active) setError('Unable to load your bookings. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadBookings();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const bookingDate = new Date(sessionDate);

      if (bookingDate <= new Date()) {
        setError('Please select a future date and time.');
        return;
      }

      await api.post('/bookings', {
        sessionDate: bookingDate.toISOString(),
        notes: notes.trim() || undefined,
      });

      setSuccess('Your booking was created successfully!');
      setSessionDate('');
      setNotes('');

      setBookings(await fetchBookings());
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        setError('You already have an active booking for this date and time.');
      } else if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to create your booking. Please try again.'
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async (bookingId: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmed) return;

    setError('');
    setSuccess('');
    setCancellingId(bookingId);

    try {
      await api.delete(`/bookings/${bookingId}`);
      setSuccess('Your booking has been cancelled successfully.');
      setBookings(await fetchBookings());
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to cancel this booking. Please try again.'
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusStyle = (status: Booking['status']) => {
    switch (status) {
      case 'CONFIRMED':
        return 'bg-green-100 text-green-700';
      case 'CANCELLED':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          My Bookings
        </h1>

        <p className="mb-8 text-slate-600">
          Create, view and manage your wellness session bookings.
        </p>

        <div className="mb-10 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-slate-800">
            Create a Booking
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="sessionDate"
                className="mb-2 block font-medium text-slate-700"
              >
                Session Date and Time
              </label>

              <input
                id="sessionDate"
                type="datetime-local"
                value={sessionDate}
                onChange={(e) => setSessionDate(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="notes"
                className="mb-2 block font-medium text-slate-700"
              >
                Additional Notes (Optional)
              </label>

              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={500}
                rows={3}
                placeholder="Add any relevant booking notes..."
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'Creating Booking...' : 'Create Booking'}
            </button>
          </form>
        </div>

        <div>
          <h2 className="mb-5 text-xl font-semibold text-slate-800">
            Your Booking History
          </h2>

          {loading ? (
            <p className="text-slate-600">Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <div className="rounded-xl bg-white p-6 text-slate-600 shadow-sm">
              You have no bookings yet.
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-semibold text-slate-800">
                      Wellness Session
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusStyle(
                        booking.status
                      )}`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <p className="mb-2 text-slate-600">
                    <strong>Session date:</strong>{' '}
                    {new Date(booking.sessionDate).toLocaleString()}
                  </p>

                  {booking.notes && (
                    <p className="mb-2 text-slate-600">
                      <strong>Notes:</strong> {booking.notes}
                    </p>
                  )}

                  <p className="mb-4 text-sm text-slate-400">
                    Booked on:{' '}
                    {new Date(booking.createdAt).toLocaleDateString()}
                  </p>

                  {booking.status !== 'CANCELLED' && (
                    <button
                      type="button"
                      onClick={() => handleCancel(booking.id)}
                      disabled={cancellingId === booking.id}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {cancellingId === booking.id
                        ? 'Cancelling...'
                        : 'Cancel Booking'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Bookings;

