import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    api.get('/me')
      .then((res) => setUser(res.data.user))
      .catch(() => navigate('/'));
  }, [navigate]);

  const handleLogout = async () => {
    await api.post('/logout');
    navigate('/');
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="home-container">
      <h2>Welcome, {user.name}!</h2>
      <p>You are logged in as {user.email}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
