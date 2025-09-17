import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

export default function Navbar() {
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Helper to check if route is active
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow mb-6">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link
          to={user ? "/dashboard" : "/login"}
          className="text-xl font-bold text-blue-600 hover:text-blue-800 transition"
        >
          CRM
        </Link>
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className={`px-3 py-2 rounded transition duration-150 ${
                  isActive('/dashboard')
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/customers"
                className={`px-3 py-2 rounded transition duration-150 ${
                  isActive('/customers')
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Customers
              </Link>
              <Link
                to="/cases"
                className={`px-3 py-2 rounded transition duration-150 ${
                  isActive('/cases')
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Cases
              </Link>
              <span className="text-gray-700 font-medium">{user.username}</span>
              <button
                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition duration-150"
                onClick={() => { dispatch(logout()); navigate('/login'); }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`px-3 py-2 rounded transition duration-150 ${
                  isActive('/login')
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className={`px-3 py-2 rounded transition duration-150 ${
                  isActive('/register')
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
