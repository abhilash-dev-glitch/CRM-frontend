import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    customers: 0,
    cases: 0,
    resolved: 0,
    pending: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      // Fetch customers
      const custRes = await api.get('/customers');
      const customers = Array.isArray(custRes.data.customers) ? custRes.data.customers : custRes.data;
      // Fetch cases
      const caseRes = await api.get('/cases');
      const cases = Array.isArray(caseRes.data.cases) ? caseRes.data.cases : caseRes.data;

      const resolved = cases.filter(cs => cs.status === 'resolved').length;
      const pending = cases.filter(cs => cs.status === 'open').length;
      const rejected = cases.filter(cs => cs.status === 'rejected').length;

      setStats({
        customers: customers.length,
        cases: cases.length,
        resolved,
        pending,
        rejected,
      });
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStats(); }, []);

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-blue-700">Dashboard</h1>
      {error && <div className="text-red-500 mb-4">{error}</div>}
      {loading ? (
        <div className="text-center py-8">Loading dashboard...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
            <span className="text-5xl font-bold text-blue-600">{stats.customers}</span>
            <span className="mt-2 text-lg text-gray-700">Customers</span>
          </div>
          <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
            <span className="text-5xl font-bold text-indigo-600">{stats.cases}</span>
            <span className="mt-2 text-lg text-gray-700">Total Cases</span>
          </div>
          <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
            <span className="text-5xl font-bold text-green-600">{stats.resolved}</span>
            <span className="mt-2 text-lg text-gray-700">Resolved Cases</span>
          </div>
          <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
            <span className="text-5xl font-bold text-orange-500">{stats.pending}</span>
            <span className="mt-2 text-lg text-gray-700">Pending Cases</span>
          </div>
          <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
            <span className="text-5xl font-bold text-red-500">{stats.rejected}</span>
            <span className="mt-2 text-lg text-gray-700">Rejected Cases</span>
          </div>
        </div>
      )}
    </div>
  );
}