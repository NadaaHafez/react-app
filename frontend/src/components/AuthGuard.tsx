import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/me', { credentials: 'include' })
      .then((res) => {
        setAuthenticated(res.ok);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!authenticated) return <Navigate to="/" />;

  return children;
}
