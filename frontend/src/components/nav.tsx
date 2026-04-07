import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export function Nav() {
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetch('http://localhost:5000/api/me', { credentials: 'include' })
      .then((res) => setLoggedIn(res.ok))
      .catch(() => setLoggedIn(false));
  }, [location]);

  const handleLogout = async () => {
    await fetch('http://localhost:5000/api/logout', {
      method: 'POST',
      credentials: 'include',
    });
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
