
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
}

function Home() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await api.get('/resources');
        setResources(response.data.data);
      } catch {
        setError('Unable to load wellness resources.');
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-emerald-700">
          Wellness Care Tracker
        </h1>

        <p className="mt-3 text-slate-600">
          Explore resources to support your health and well-being.
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">
          Wellness Resources
        </h2>

        {loading && <p className="mt-4">Loading resources...</p>}

        {error && <p className="mt-4 text-red-600">{error}</p>}

        <div className="mt-6 grid gap-5">
          {resources.map((resource) => (
            <article
              key={resource.id}
              className="rounded-xl bg-white p-6 shadow-sm"
            >
              <span className="text-sm font-semibold text-emerald-700">
                {resource.category}
              </span>

              <h3 className="mt-2 text-xl font-bold text-slate-900">
                {resource.title}
              </h3>

              <p className="mt-3 text-slate-600">
                {resource.description}
              </p>

              <Link
                to={`/resources/${resource.id}`}
                className="mt-4 inline-block font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
              >
                Read More
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Home;

