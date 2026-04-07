import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../api';

export function Nav() {
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    api.get('/me')
      .then(() => setLoggedIn(true))
      .catch(() => setLoggedIn(false));
  }, [location]);

  const handleLogout = async () => {
    await api.post('/logout');
    setLoggedIn(false);
    navigate('/');
  };

  return (
    <nav className="nav">
      <ul>
        {!loggedIn ? (
          <>
            <li><Link to="/">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/home">Home</Link></li>
            <li><a onClick={handleLogout} style={{ cursor: 'pointer' }}>Logout</a></li>
          </>
        )}
      </ul>
    </nav>
  );
}
