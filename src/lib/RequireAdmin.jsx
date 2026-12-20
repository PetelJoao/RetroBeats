import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getCurrentSession } from '../services/authService';

export default function RequireAdmin({ children }) {
  const [checking, setChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;

    async function check() {
      try {
        const session = await getCurrentSession();
        if (!isMounted) return;
        setIsAuthenticated(Boolean(session));
      } catch {
        if (!isMounted) return;
        setIsAuthenticated(false);
      } finally {
        if (isMounted) setChecking(false);
      }
    }

    check();

    return () => {
      isMounted = false;
    };
  }, []);

  if (checking) {
    return (
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center bg-[#050505]">
        <div className="text-xs text-neutral-400">Verificando sessão...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  }

  return children;
}

