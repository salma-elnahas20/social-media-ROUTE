import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router";
import TokenContextProvider from './components/context/TokenContextProvider';
import UserContextProvider from './components/context/UserContext.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TokenContextProvider>
      <UserContextProvider>
    <App />
    </UserContextProvider>
    </TokenContextProvider>
  </StrictMode>,
)
