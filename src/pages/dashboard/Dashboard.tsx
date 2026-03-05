import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import api from '../../services/api';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, DollarSign, LogOut } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const [startups, setStartups] = useState([]);

  useEffect(() => {
    api.get('/startups').then((res) => setStartups(res.data)).catch(console.error);
  }, []);

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800">FMCIII Portal</h2>
          <p className="text-xs text-slate-500 mt-1">{user?.role} View</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg">
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link to="/applications" className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">
            <FileText size={20} /> Applications
          </Link>
          <Link to="/mentors" className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">
            <Users size={20} /> Mentors
          </Link>
          <Link to="/funding" className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">
            <DollarSign size={20} /> Funding
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-200">
          <button onClick={logout} className="flex items-center gap-3 px-3 py-2 w-full text-slate-600 hover:bg-slate-50 rounded-lg">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Welcome, {user?.email}</h1>
          <p className="text-slate-500">Here's an overview of your incubator.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-medium text-slate-500">Total Startups</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">{startups.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-medium text-slate-500">Active Mentors</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">12</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-medium text-slate-500">Total Funding</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">$2.4M</p>
          </div>
        </div>
      </main>
    </div>
  );
}
