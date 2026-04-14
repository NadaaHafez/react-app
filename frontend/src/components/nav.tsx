import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../api';

export function Nav() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    api.get('/me')
      .then((res) => {
        setLoggedIn(true);
        setIsAdmin(res.data.user.role === 'admin');
      })
      .catch(() => setLoggedIn(false));
  }, [location]);

  const handleLogout = async () => {
    await api.post('/logout');
    setLoggedIn(false);
    navigate('/');
  };

  return (
    <nav className="bg-gray-900 px-8 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to={loggedIn ? '/home' : '/'} className="flex items-center gap-2 no-underline">
          <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <span className="text-xl font-bold text-white">Taskly</span>
        </Link>

        <ul className="flex gap-6 items-center list-none m-0 p-0">
          {!loggedIn ? (
            <>
              <li><Link to="/" className="text-gray-300 hover:text-white font-medium text-sm no-underline transition-colors">Login</Link></li>
              <li><Link to="/register" className="text-gray-300 hover:text-white font-medium text-sm no-underline transition-colors">Register</Link></li>
            </>
          ) : (
            <>
              <li><Link to="/home" className="text-gray-300 hover:text-white font-medium text-sm no-underline transition-colors">Home</Link></li>
              {isAdmin && <li><Link to="/audit" className="text-gray-300 hover:text-white font-medium text-sm no-underline transition-colors">Audit Logs</Link></li>}
              <li><a onClick={handleLogout} className="text-gray-300 hover:text-white font-medium text-sm cursor-pointer transition-colors">Logout</a></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
