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
    <div className="audit-container">
      <h2>Audit Logs</h2>

      <div className="audit-filters">
        <select value={filterAction} onChange={(e) => handleFilter(e.target.value)}>
          <option value="">All Actions</option>
          <option value="LOGIN">Login</option>
          <option value="LOGOUT">Logout</option>
          <option value="REGISTER">Register</option>
          <option value="CREATE_TODO">Create Todo</option>
          <option value="UPDATE_TODO">Update Todo</option>
          <option value="DELETE_TODO">Delete Todo</option>
        </select>
      </div>

      {message && <p className="error-msg">{message}</p>}

      <table className="audit-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>User</th>
            <th>Action</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
              <td>{log.user?.name} ({log.user?.email})</td>
              <td><span className={`badge badge-${log.action.toLowerCase()}`}>{log.action}</span></td>
              <td>{log.details}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {logs.length === 0 && <p className="no-logs">No logs found</p>}
    </div>
  );
}
