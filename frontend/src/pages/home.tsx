import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/me', { credentials: 'include' })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setUser(data.user))
      .catch(() => navigate('/'));
  }, [navigate]);

  const handleLogout = async () => {
    await fetch('http://localhost:5000/api/logout', {
      method: 'POST',
      credentials: 'include',
    });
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
