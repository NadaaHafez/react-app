import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import api from '../api';

interface AuditLog {
  _id: string;
  user: { name: string; email: string };
  action: string;
  resource: string;
  details: string;
  createdAt: string;
}

const badgeColors: Record<string, string> = {
  LOGIN: 'bg-green-100 text-green-800',
  REGISTER: 'bg-green-100 text-green-800',
  LOGOUT: 'bg-yellow-100 text-yellow-800',
  CREATE_TODO: 'bg-blue-100 text-blue-800',
  UPDATE_TODO: 'bg-indigo-100 text-indigo-800',
  DELETE_TODO: 'bg-red-100 text-red-800',
};

export function Audit() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [message, setMessage] = useState('');
  const [filterAction, setFilterAction] = useState('');

  useEffect(() => {
    api.get('/me').then((res) => {
      if (res.data.user.role !== 'admin') navigate('/home');
    }).catch(() => navigate('/'));

    fetchLogs();
  }, [navigate]);

  const fetchLogs = async (action?: string) => {
    try {
      const params = action ? { action } : {};
      const res = await api.get('/audit', { params });
      setLogs(res.data);
    } catch (err) {
      if (isAxiosError(err)) setMessage(err.response?.data?.message || 'Error');
    }
  };

  const handleFilter = (action: string) => {
    setFilterAction(action);
    fetchLogs(action || undefined);
  };

  return (
    <div className="flex-1 max-w-5xl w-full mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">Audit Logs</h2>

      <div className="mb-6">
        <select
          value={filterAction}
          onChange={(e) => handleFilter(e.target.value)}
          className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-800 cursor-pointer"
        >
          <option value="">All Actions</option>
          <option value="LOGIN">Login</option>
          <option value="LOGOUT">Logout</option>
          <option value="REGISTER">Register</option>
          <option value="CREATE_TODO">Create Todo</option>
          <option value="UPDATE_TODO">Update Todo</option>
          <option value="DELETE_TODO">Delete Todo</option>
        </select>
      </div>

      {message && <p className="text-red-500 text-center text-sm mb-4">{message}</p>}

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Time</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">User</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Action</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-gray-500">{new Date(log.createdAt).toLocaleString()}</td>
                <td className="px-6 py-3 text-gray-700">{log.user?.name} ({log.user?.email})</td>
                <td className="px-6 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-semibold uppercase ${badgeColors[log.action] || 'bg-gray-100 text-gray-600'}`}>
                    {log.action}
                  </span>
                </td>
                <td className="px-6 py-3 text-gray-500">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {logs.length === 0 && (
          <p className="text-center text-gray-400 py-12">No logs found</p>
        )}
      </div>
    </div>
  );
}
