
import { useEffect, useState } from 'react';
import axios from 'axios';
import api from '../api/axios';

interface SupportRequest {
  id: string;
  subject: string;
  message: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  createdAt: string;
  updatedAt: string;
}

function SupportRequests() {
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchRequests = async () => {
    const response = await api.get('/support-requests/my');
    return response.data as SupportRequest[];
  };

  useEffect(() => {
    let active = true;

    const loadRequests = async () => {
      try {
        const data = await fetchRequests();
        if (active) setRequests(data);
      } catch (err: unknown) {
        if (active) {
          setError(
            axios.isAxiosError(err)
              ? 'Unable to load your support requests. Please try again.'
              : 'Something went wrong.',
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRequests();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError('');
    setSuccess('');

    try {
      setSubmitting(true);

      await api.post('/support-requests', {
        subject,
        message,
      });

      setSubject('');
      setMessage('');

      setSuccess('Your support request was submitted successfully.');

      setRequests(await fetchRequests());
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to submit your support request. Please try again.'
        );
      } else {
        setError('Something went wrong.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusStyle = (status: SupportRequest['status']) => {
    switch (status) {
      case 'OPEN':
        return 'bg-blue-100 text-blue-700';
      case 'IN_PROGRESS':
        return 'bg-amber-100 text-amber-700';
      case 'RESOLVED':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-5xl">
        <div>
          <h1 className="text-3xl font-bold text-emerald-700">
            Support Requests
          </h1>

          <p className="mt-3 text-slate-600">
            Submit a request and track its progress through our support system.
          </p>
        </div>

        {/* Submit Support Request Form */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Submit a New Request
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Subject
              </label>

              <input
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Enter your request subject..."
                required
                maxLength={150}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Message
              </label>

              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Explain how we can assist you..."
                required
                maxLength={2000}
                rows={5}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </section>

        {/* Existing Support Requests */}
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            My Requests
          </h2>

          {loading && (
            <p className="mt-5 text-slate-600">
              Loading your support requests...
            </p>
          )}

          {!loading && !error && requests.length === 0 && (
            <div className="mt-5 rounded-xl bg-white p-8 text-center shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800">
                No Support Requests Yet
              </h3>

              <p className="mt-3 text-slate-600">
                Your submitted requests will appear here.
              </p>
            </div>
          )}

          {!loading && requests.length > 0 && (
            <div className="mt-5 space-y-5">
              {requests.map((request) => (
                <article
                  key={request.id}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-slate-900">
                      {request.subject}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(request.status)}`}
                    >
                      {request.status.replace('_', ' ')}
                    </span>
                  </div>

                  <p className="mt-4 leading-7 text-slate-600">
                    {request.message}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-500">
                    <p>
                      <strong>Submitted:</strong>{' '}
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>

                    <p className="mt-2">
                      <strong>Last updated:</strong>{' '}
                      {new Date(request.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default SupportRequests;
