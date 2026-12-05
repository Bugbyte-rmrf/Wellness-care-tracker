
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import api from '../api/axios';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  content: string;
}

function Resources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await api.get('/resources', {
          params: {
            search: search || undefined,
            category: category || undefined,
          },
        });

        setResources(response.data.data);
      } catch (err: unknown) {
        if (axios.isAxiosError(err)) {
          setError('Unable to load resources. Please try again.');
        } else {
          setError('Something went wrong.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, [search, category]);

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-5xl">
        <div>
          <h1 className="text-3xl font-bold text-emerald-700">
            Wellness Resources
          </h1>

          <p className="mt-3 text-slate-600">
            Explore educational resources to support your health and well-being.
          </p>
        </div>

        <section className="mt-8 grid gap-4 rounded-xl bg-white p-5 shadow-sm md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Search Resources
            </label>

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by title or description..."
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Filter by Category
            </label>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
            >
              <option value="">All Categories</option>
              <option value="PHYSICAL">Physical Health</option>
              <option value="MENTAL">Mental Health</option>
              <option value="NUTRITION">Nutrition</option>
              <option value="LIFESTYLE">Lifestyle</option>
              <option value="PREVENTION">Prevention</option>
            </select>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-slate-900">
            Available Resources
          </h2>

          {loading && (
            <p className="mt-5 text-slate-600">
              Loading resources...
            </p>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-4 text-red-700">
              {error}
            </p>
          )}

          {!loading && !error && resources.length === 0 && (
            <p className="mt-5 rounded-lg bg-white p-6 text-slate-600">
              No resources found. Try another search or category.
            </p>
          )}

          {!loading && !error && resources.length > 0 && (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {resources.map((resource) => (
                <article
                  key={resource.id}
                  className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {resource.category}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    {resource.title}
                  </h3>

                  <p className="mt-3 text-slate-600">
                    {resource.description}
                  </p>

                  <Link
                    to={`/resources/${resource.id}`}
                    className="mt-5 inline-block font-semibold text-emerald-700 hover:underline"
                  >
                    Read More →
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Resources;
