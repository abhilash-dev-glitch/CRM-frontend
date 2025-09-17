import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api"; // <-- adjust path based on your project

function CustomerForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch customer data if editing
  useEffect(() => {
    if (!id) return;

    api
      .get(`/customers/${id}`)
      .then((res) => {
        const c = res.data;
        setName(c.name);
        setEmail(c.contact_info?.email || "");
        setPhone(c.contact_info?.phone || "");
        setAddress(c.contact_info?.address || "");
      })
      .catch((err) =>
        setError(err?.response?.data?.message || err.message)
      );
  }, [id]);

  // Handle submit
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.patch(`/customers/${id}`, {
          name,
          contact_info: { email, phone, address },
        });
      } else {
        await api.post("/customers", {
          name,
          contact_info: { email, phone, address },
        });
      }
      navigate("/customers");
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white shadow rounded">
      <h2 className="text-xl mb-4">{id ? "Edit" : "Create"} Customer</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}

      <form onSubmit={submit}>
        <label className="block">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded mb-2"
          required
        />

        <label className="block">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded mb-2"
          type="email"
        />

        <label className="block">Phone</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />

        <label className="block">Address</label>
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />

        <button className="px-4 py-2 bg-blue-600 text-white rounded">
          Save
        </button>
      </form>
    </div>
  );
}

export default CustomerForm;
