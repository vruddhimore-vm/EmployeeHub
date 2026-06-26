import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './auth/authcontext.tsx';
import AuthInitializer from './auth/AuthInitializer.tsx';

createRoot(document.getElementById('root')!).render(
    <AuthProvider>
       <StrictMode>
          <AuthInitializer />
        <App />
      </StrictMode>,
    </AuthProvider>
 
)
