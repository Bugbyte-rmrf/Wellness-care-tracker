
import { useEffect, useState, type FormEvent } from 'react';
import axios from 'axios';
import api from '../api/axios';

type ResourceCategory =
  | 'PHYSICAL'
  | 'MENTAL'
  | 'NUTRITION'
  | 'LIFESTYLE'
  | 'PREVENTION';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  content: string;
  createdAt: string;
  updatedAt: string;
}

interface ResourceForm {
  title: string;
  description: string;
  category: ResourceCategory;
  content: string;
}

const initialForm: ResourceForm = {
  title: '',
  description: '',
  category: 'MENTAL',
  content: '',
};

function AdminResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [form, setForm] = useState<ResourceForm>(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchResources = async () => {
    const response = await api.get('/resources');
    return response.data.data as Resource[];
  };

  useEffect(() => {
    let active = true;

    const loadResources = async () => {
      try {
        const data = await fetchResources();
        if (active) setResources(data);
      } catch {
        if (active) setError('Unable to load resources. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadResources();
    return () => {
      active = false;
    };
  }, []);

  const handleInputChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError('');
    setSuccess('');
    setSaving(true);

    try {
      if (editingId) {
        await api.patch(`/resources/${editingId}`, form);
        setSuccess('Resource updated successfully.');
      } else {
        await api.post('/resources', form);
        setSuccess('Resource created successfully.');
      }

      setForm(initialForm);
      setEditingId(null);

      setResources(await fetchResources());
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to save the resource. Please try again.'
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (resource: Resource) => {
    setEditingId(resource.id);

    setForm({
      title: resource.title,
      description: resource.description,
      category: resource.category,
      content: resource.content,
    });

    setError('');
    setSuccess('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (resourceId: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this resource? This action cannot be undone.'
    );

    if (!confirmed) return;

    setError('');
    setSuccess('');

    try {
      await api.delete(`/resources/${resourceId}`);

      setSuccess('Resource deleted successfully.');

      if (editingId === resourceId) {
        setEditingId(null);
        setForm(initialForm);
      }

      setResources(await fetchResources());
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to delete the resource. Please try again.'
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          Manage Resources
        </h1>

        <p className="mb-8 text-slate-600">
          Create, update and manage wellness information in the resource
          catalogue.
        </p>

        <div className="mb-10 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-slate-800">
            {editingId ? 'Edit Resource' : 'Add New Resource'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="title"
                className="mb-2 block font-medium text-slate-700"
              >
                Resource Title
              </label>

              <input
                id="title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleInputChange}
                maxLength={150}
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                placeholder="Enter resource title"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block font-medium text-slate-700"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleInputChange}
                maxLength={500}
                rows={2}
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                placeholder="Briefly describe the resource"
              />
            </div>

            <div>
              <label
                htmlFor="category"
                className="mb-2 block font-medium text-slate-700"
              >
                Category
              </label>

              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleInputChange}
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              >
                <option value="PHYSICAL">Physical</option>
                <option value="MENTAL">Mental</option>
                <option value="NUTRITION">Nutrition</option>
                <option value="LIFESTYLE">Lifestyle</option>
                <option value="PREVENTION">Prevention</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="content"
                className="mb-2 block font-medium text-slate-700"
              >
                Resource Content
              </label>

              <textarea
                id="content"
                name="content"
                value={form.content}
                onChange={handleInputChange}
                rows={6}
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                placeholder="Enter the full resource information"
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

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Resource'
                    : 'Create Resource'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="rounded-lg bg-slate-200 px-6 py-3 font-medium text-slate-700 hover:bg-slate-300"
                >
                  Cancel Editing
                </button>
              )}
            </div>
          </form>
        </div>

        <div>
          <h2 className="mb-5 text-xl font-semibold text-slate-800">
            Existing Resources ({resources.length})
          </h2>

          {loading ? (
            <p className="text-slate-600">Loading resources...</p>
          ) : resources.length === 0 ? (
            <div className="rounded-xl bg-white p-6 text-slate-600 shadow-sm">
              No resources have been added yet.
            </div>
          ) : (
            <div className="space-y-4">
              {resources.map((resource) => (
                <div
                  key={resource.id}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">
                        {resource.title}
                      </h3>

                      <span className="mt-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                        {resource.category}
                      </span>
                    </div>
                  </div>

                  <p className="mb-3 text-slate-600">
                    {resource.description}
                  </p>

                  <p className="mb-5 whitespace-pre-wrap text-sm text-slate-500">
                    {resource.content}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(resource)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(resource.id)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminResources;
