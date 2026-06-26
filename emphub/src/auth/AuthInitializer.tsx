import { useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './authcontext';

export default function AuthInitializer() {
  const { setAccessToken } = useAuth();

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/auth/refresh`,
          {},
          {
            withCredentials: true,
          },
        );

        const token = response.data.accessToken ?? response.data.access_token ?? response.data.token;
        setAccessToken(token ?? null);
      } catch (error) {
        console.error('Auth refresh failed:', error);
        setAccessToken(null);
      }
    };

    restoreSession();
  }, [setAccessToken]);

  return null;
}