
import { useEffect, useState } from 'react';
import axios from 'axios';
import api from '../api/axios';

type SupportStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';

interface SupportRequest {
  id: string;
  subject: string;
  message: string;
  status: SupportStatus;
  createdAt: string;
  user?: {
    name: string;
    email: string;
  };
}

function AdminSupportRequests() {
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchRequests = async () => {
    const response = await api.get('/support-requests');
    return response.data as SupportRequest[];
  };

  useEffect(() => {
    let active = true;

    const loadRequests = async () => {
      try {
        const data = await fetchRequests();
        if (active) setRequests(data);
      } catch {
        if (active) setError('Unable to load support requests. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRequests();
    return () => {
      active = false;
    };
  }, []);

  const handleStatusChange = async (
    requestId: string,
    newStatus: SupportStatus
  ) => {
    setError('');
    setSuccess('');
    setUpdatingId(requestId);

    try {
      await api.patch(`/support-requests/${requestId}/status`, {
        status: newStatus,
      });

      setSuccess('Support request status updated successfully.');

      setRequests(await fetchRequests());
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to update the request status.'
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status: SupportStatus) => {
    switch (status) {
      case 'RESOLVED':
        return 'bg-green-100 text-green-700';
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          Manage Support Requests
        </h1>

        <p className="mb-8 text-slate-600">
          Review user requests and update their progress.
        </p>

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-slate-600">
            Total support requests
          </p>

          <p className="mt-1 text-3xl font-bold text-slate-800">
            {requests.length}
          </p>
        </div>

        {loading ? (
          <p className="text-slate-600">Loading support requests...</p>
        ) : requests.length === 0 ? (
          <div className="rounded-xl bg-white p-6 text-slate-600 shadow-sm">
            There are no support requests yet.
          </div>
        ) : (
          <div className="space-y-5">
            {requests.map((request) => (
              <div
                key={request.id}
                className="rounded-xl bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                      {request.subject}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Submitted by: {request.user?.name || 'Unknown user'}
                    </p>

                    {request.user?.email && (
                      <p className="text-sm text-slate-500">
                        {request.user.email}
                      </p>
                    )}
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                      request.status
                    )}`}
                  >
                    {request.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="mb-5 rounded-lg bg-slate-50 p-4">
                  <p className="whitespace-pre-wrap text-slate-700">
                    {request.message}
                  </p>
                </div>

                <p className="mb-5 text-sm text-slate-400">
                  Submitted on:{' '}
                  {new Date(request.createdAt).toLocaleString()}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor={`status-${request.id}`}
                    className="font-medium text-slate-700"
                  >
                    Update status:
                  </label>

                  <select
                    id={`status-${request.id}`}
                    value={request.status}
                    disabled={updatingId === request.id}
                    onChange={(event) =>
                      handleStatusChange(
                        request.id,
                        event.target.value as SupportStatus
                      )
                    }
                    className="rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500 disabled:opacity-50"
                  >
                    <option value="OPEN">Open</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="RESOLVED">Resolved</option>
                  </select>

                  {updatingId === request.id && (
                    <span className="text-sm text-slate-500">
                      Updating...
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminSupportRequests;
