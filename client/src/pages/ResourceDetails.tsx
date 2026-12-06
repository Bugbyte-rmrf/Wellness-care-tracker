
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import api from '../api/axios';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  content: string;
}

function ResourceDetails() {
  const { id } = useParams<{ id: string }>();

  const [resource, setResource] = useState<Resource | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    let active = true;
    const fetchResource = async () => {
      try {
        const response = await api.get(`/resources/${id}`);
        if (active) setResource(response.data);
      } catch (err: unknown) {
        if (active) {
          if (axios.isAxiosError(err) && err.response?.status === 404) {
            setError('Resource not found.');
          } else {
            setError('Unable to load this resource. Please try again.');
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchResource();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading && id) {
    return (
      <main className="min-h-screen bg-slate-100 p-8">
        <p className="text-center text-slate-600">
          Loading resource...
        </p>
      </main>
    );
  }

  if (error || !resource) {
    return (
      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm">
          <p className="text-red-600">
            {error || (id ? 'Resource not found.' : 'Invalid resource ID.')}
          </p>

          <Link
            to="/resources"
            className="mt-5 inline-block font-medium text-emerald-700 hover:underline"
          >
            Back to Resources
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/resources"
          className="font-medium text-emerald-700 hover:underline"
        >
          ← Back to Resources
        </Link>

        <article className="mt-6 rounded-xl bg-white p-6 shadow-sm md:p-10">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {resource.category}
          </span>

          <h1 className="mt-5 text-3xl font-bold text-slate-900">
            {resource.title}
          </h1>

          <p className="mt-4 text-lg leading-7 text-slate-600">
            {resource.description}
          </p>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <h2 className="text-xl font-semibold text-slate-900">
              About This Resource
            </h2>

            <p className="mt-4 whitespace-pre-line leading-8 text-slate-700">
              {resource.content}
            </p>
          </div>

          <div className="mt-8 rounded-lg bg-emerald-50 p-4">
            <p className="text-sm leading-6 text-emerald-900">
              This resource is provided for educational purposes only.
              It does not replace professional medical advice,
              diagnosis, or treatment.
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}

export default ResourceDetails;
