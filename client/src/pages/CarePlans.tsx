
import { useEffect, useState } from 'react';
import axios from 'axios';
import api from '../api/axios';

interface CarePlan {
  id: string;
  title: string;
  description: string | null;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
}

function CarePlans() {
  const [carePlans, setCarePlans] = useState<CarePlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchCarePlans = async () => {
    const response = await api.get('/care-plans');
    return response.data as CarePlan[];
  };

  useEffect(() => {
    let active = true;

    const loadCarePlans = async () => {
      try {
        const data = await fetchCarePlans();
        if (active) setCarePlans(data);
      } catch {
        if (active) setError('Unable to load your care plans. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadCarePlans();
    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStartDate('');
    setEndDate('');
    setEditingId(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (startDate && endDate && endDate < startDate) {
      setError('The end date cannot be earlier than the start date.');
      return;
    }

    try {
      setSubmitting(true);

      const data = {
        title,
        description: description || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      };

      if (editingId) {
        await api.patch(`/care-plans/${editingId}`, data);
        setSuccess('Care plan updated successfully.');
      } else {
        await api.post('/care-plans', data);
        setSuccess('Care plan created successfully.');
      }

      resetForm();
      setCarePlans(await fetchCarePlans());
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to save your care plan. Please try again.'
        );
      } else {
        setError('Something went wrong.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (plan: CarePlan) => {
    setEditingId(plan.id);
    setTitle(plan.title);
    setDescription(plan.description || '');
    setStartDate(
      plan.startDate ? plan.startDate.substring(0, 10) : ''
    );
    setEndDate(
      plan.endDate ? plan.endDate.substring(0, 10) : ''
    );

    setError('');
    setSuccess('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this care plan? This action cannot be undone.'
    );

    if (!confirmed) return;

    setError('');
    setSuccess('');

    try {
      setDeletingId(id);

      await api.delete(`/care-plans/${id}`);

      if (editingId === id) {
        resetForm();
      }

      setSuccess('Care plan deleted successfully.');
      setCarePlans(await fetchCarePlans());
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to delete this care plan. Please try again.'
        );
      } else {
        setError('Something went wrong.');
      }
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-5xl">
        <div>
          <h1 className="text-3xl font-bold text-emerald-700">
            My Care Plans
          </h1>

          <p className="mt-3 text-slate-600">
            Create and manage your personal wellness goals and care plans.
          </p>
        </div>

        {/* Create and Edit Form */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            {editingId ? 'Edit Care Plan' : 'Create a New Care Plan'}
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Care Plan Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Improve My Sleep Routine"
                required
                maxLength={100}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Description
              </label>

              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe your wellness goal..."
                maxLength={500}
                rows={4}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Start Date
                </label>

                <input
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  End Date
                </label>

                <input
                  type="date"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(event) => setEndDate(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-600"
                />
              </div>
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

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {submitting
                  ? 'Saving...'
                  : editingId
                    ? 'Update Care Plan'
                    : 'Create Care Plan'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg bg-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-300"
                >
                  Cancel Editing
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Care Plans List */}
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            Your Care Plans
          </h2>

          {loading && (
            <p className="mt-5 text-slate-600">
              Loading your care plans...
            </p>
          )}

          {!loading && carePlans.length === 0 && (
            <div className="mt-5 rounded-xl bg-white p-8 text-center shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800">
                No Care Plans Yet
              </h3>

              <p className="mt-3 text-slate-600">
                Create your first care plan using the form above.
              </p>
            </div>
          )}

          {!loading && carePlans.length > 0 && (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {carePlans.map((plan) => (
                <article
                  key={plan.id}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-bold text-slate-900">
                    {plan.title}
                  </h3>

                  <p className="mt-3 leading-6 text-slate-600">
                    {plan.description || 'No description provided.'}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-500">
                    <p>
                      <strong>Start date:</strong>{' '}
                      {plan.startDate
                        ? new Date(plan.startDate).toLocaleDateString()
                        : 'Not specified'}
                    </p>

                    <p className="mt-2">
                      <strong>End date:</strong>{' '}
                      {plan.endDate
                        ? new Date(plan.endDate).toLocaleDateString()
                        : 'Not specified'}
                    </p>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(plan)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(plan.id)}
                      disabled={deletingId === plan.id}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                    >
                      {deletingId === plan.id ? 'Deleting...' : 'Delete'}
                    </button>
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

export default CarePlans;
