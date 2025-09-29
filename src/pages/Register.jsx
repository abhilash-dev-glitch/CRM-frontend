import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';


export default function Register(){
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [userType, setUserType] = useState('customer'); 
const [error, setError] = useState(null);
const navigate = useNavigate();


const submit = async (e) => {
e.preventDefault();
try {
    // 3. Include userType in the payload sent to the backend
    await api.post('/auth/register', { username, password, userType }); 
    navigate('/login');
} catch (err) { 
    setError(err?.response?.data?.message || err.message); 
}
};


return (
<div className="max-w-md mx-auto mt-12 p-6 bg-white shadow rounded">
<h2 className="text-xl font-semibold mb-4">Register</h2>
{error && <div className="text-red-500 mb-2">{error}</div>}
<form onSubmit={submit}>
    <label className="block">Username</label>
    <input 
        value={username} 
        onChange={e=>setUsername(e.target.value)} 
        className="w-full p-2 border rounded mb-2" 
    />

    <label className="block">Password</label>
    <input 
        type="password" 
        value={password} 
        onChange={e=>setPassword(e.target.value)} 
        className="w-full p-2 border rounded mb-4" 
    />

    {/* 2. New Input: User Type Selector */}
    <label className="block mb-1">Account Type</label>
    <select 
        value={userType} 
        onChange={e => setUserType(e.target.value)}
        className="w-full p-2 border rounded mb-4 bg-white"
    >
        <option value="customer">End User (Customer)</option>
        <option value="agent">Agent</option>
    </select>
    {/* End New Input */}

    <button className="px-4 py-2 bg-blue-600 text-white rounded">Register</button>
</form>
</div>
);
}