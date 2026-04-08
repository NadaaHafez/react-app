import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../api';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    api.get('/me')
      .then(() => {
        setAuthenticated(true);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!authenticated) return <Navigate to="/" />;

  return children;
}


