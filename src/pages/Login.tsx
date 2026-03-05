import React from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      // Mocking Google Auth for preview
      const response = await api.post('/auth/google', { token: 'mock-token' });
      login(response.data.token, response.data.user);
      navigate('/');
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">FMCIII Portal</h1>
          <p className="mt-2 text-sm text-slate-600">Incubator Management Platform</p>
        </div>
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 flex items-center justify-center gap-2 bg-white border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          Sign in with Google
        </button>
      </div>
    </div>
  );
}
