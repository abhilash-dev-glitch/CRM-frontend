import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function Cases() {
  const [cases, setCases] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 6; // Number of cases per page

  const fetchCases = async () => {
    try {
      const res = await api.get(`/cases?page=${page}&limit=${pageSize}`);
      setCases(res.data.cases || res.data); // Adjust if your API returns {cases, totalPages}
      setTotalPages(res.data.totalPages || Math.ceil((res.data.total || res.data.length) / pageSize));
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
      setCases([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCases(); }, [page]);

  const handleAction = async (id, action) => {
    try {
      await api.patch(`/cases/${id}`, { status: action });
      setCases(prev =>
        prev.map(cs =>
          cs._id === id ? { ...cs, status: action } : cs
        )
      );
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    }
  };

  if (loading) return <div className="text-center py-8">Loading cases...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-blue-700">Customer Cases</h2>
      {error && <div className="text-red-500 mb-4">{error}</div>}
      <ul>
        {cases.map(cs => (
          <li
            key={cs._id}
            className="mb-6 p-5 border border-gray-200 rounded-lg shadow-sm bg-white"
          >
            <div className="font-semibold text-lg text-gray-800">{cs.title || cs.issue}</div>
            <div className="text-gray-600 mb-2">{cs.description}</div>
            <div className="mb-2 text-sm">
              <span className="font-semibold">Customer ID:</span> {typeof cs.customer_id === 'object' ? cs.customer_id.$oid : cs.customer_id}
              <br />
              <span className="font-semibold">Agent ID:</span> {typeof cs.assigned_to === 'object' ? cs.assigned_to.$oid : cs.assigned_to}
              <br />
              <span className="font-semibold">Priority:</span> <span className="text-red-500">{cs.priority}</span>
              <br />
              <span className="font-semibold">Created:</span> {cs.createdAt ? new Date(cs.createdAt.$date || cs.createdAt).toLocaleString() : ''}
              <br />
              <span className="font-semibold">Updated:</span> {cs.updatedAt ? new Date(cs.updatedAt.$date || cs.updatedAt).toLocaleString() : ''}
            </div>
            <div className="mb-2">
              Status:{' '}
              <span
                className={
                  cs.status === 'open'
                    ? 'text-orange-500 font-bold'
                    : cs.status === 'resolved'
                    ? 'text-green-600 font-bold'
                    : 'text-red-500 font-bold'
                }
              >
                {cs.status}
              </span>
            </div>
            {cs.status === 'open' && (
              <div>
                <button
                  className="bg-green-500 text-white px-4 py-2 rounded mr-3 hover:bg-green-600 transition"
                  onClick={() => handleAction(cs._id, 'resolved')}
                >
                  Resolve
                </button>
                <button
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                  onClick={() => handleAction(cs._id, 'rejected')}
                >
                  Reject
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {/* Pagination Controls */}
      <div className="flex justify-center mt-6 gap-2">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>
        <span className="px-3 py-1">{page} / {totalPages}</span>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}