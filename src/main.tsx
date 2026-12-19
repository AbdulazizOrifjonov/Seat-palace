import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { AppPrefsProvider } from './i18n/AppPrefsContext';
import { StoreProvider } from './context/StoreContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppPrefsProvider>
      <StoreProvider>
        <App />
      </StoreProvider>
    </AppPrefsProvider>
  </StrictMode>
);
