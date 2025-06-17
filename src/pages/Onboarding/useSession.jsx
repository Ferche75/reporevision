import { useEffect, useState } from 'react';
import storage from './storage';

export default function useSession() {
  const [session, setSession] = useState(storage.getSession());

  useEffect(() => {
    // Si querés: podés añadir aquí listeners a localStorage si se actualiza desde otras tabs
  }, []);

  return {
    ...session,
    isAuthenticated: storage.isAuthenticated(),
    logout: () => {
      storage.clearSession();
      window.location.href = '/'; // o usar navigate si estás en react-router
    }
  };
}
