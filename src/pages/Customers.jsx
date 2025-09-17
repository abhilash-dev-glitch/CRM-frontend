import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 6; // Number of customers per page

  const fetchCustomers = async () => {
    try {
      const res = await api.get(`/customers?page=${page}&limit=${pageSize}`);
      setCustomers(res.data.customers || res.data); // Adjust if your API returns {customers, totalPages}
      setTotalPages(res.data.totalPages || Math.ceil((res.data.total || res.data.length) / pageSize));
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    }
  };

  useEffect(() => { fetchCustomers(); }, [page]);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl">Customers</h1>
        <Link to="/customers/new" className="px-3 py-1 bg-blue-600 text-white rounded">New</Link>
      </div>
      {error && <div className="text-red-500">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {customers.map(c => (
          <div key={c._id} className="p-4 bg-white shadow rounded">
            <h3 className="font-bold">{c.name}</h3>
            <div>{c.contact_info?.email}</div>
            <div>{c.contact_info?.phone}</div>
            <div className="mt-2 flex gap-2">
              <Link to={`/customers/${c._id}`} className="px-2 py-1 border rounded">View</Link>
            </div>
          </div>
        ))}
      </div>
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

