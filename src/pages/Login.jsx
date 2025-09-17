import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import api from '../api/api';


export default function Login(){
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const dispatch = useDispatch();
const navigate = useNavigate();


const handleSubmit = async (e) => {
e.preventDefault();
try {
const res = await api.post('/auth/login', { username, password });
const token = res.data.token;
const decoded = jwtDecode(token);
dispatch(login({ id: decoded.id, username: decoded.username, token }));
localStorage.setItem('token', token);
navigate('/dashboard');
} catch (err) { setError(err?.response?.data?.message || 'Login failed'); }
};


return (
<form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
<h2 className="text-2xl font-bold mb-4">Login</h2>
{error && <div className="text-red-500 mb-2">{error}</div>}
<input
type="text"
placeholder="Username"
className="w-full mb-3 px-3 py-2 border rounded"
value={username}
onChange={e => setUsername(e.target.value)}
required
/>
<input
type="password"
placeholder="Password"
className="w-full mb-3 px-3 py-2 border rounded"
value={password}
onChange={e => setPassword(e.target.value)}
required
/>
<button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
</form>
);
}

