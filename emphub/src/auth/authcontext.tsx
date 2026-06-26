import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

import { setAccessToken as setGlobalAccessToken } from '../auth/authToken';

interface AuthContextType {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [accessTokenState, setAccessTokenState] =
    useState<string | null>(null);

  const setAccessToken = (token: string | null) => {
    setAccessTokenState(token);
    setGlobalAccessToken(token);
  };

  return (
    <AuthContext.Provider
      value={{
        accessToken: accessTokenState,
        setAccessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within AuthProvider',
    );
  }

  return context;
}