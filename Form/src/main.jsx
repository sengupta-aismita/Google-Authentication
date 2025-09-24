import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Auth0Provider } from '@auth0/auth0-react';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Auth0Provider 
    domain="dev-5danulur63r838uj.us.auth0.com"
    clientId="eGy3f0MowPYawlnjzQ0koCM1miKsM8cf"
    authorizationParams={{
      redirect_uri: window.location.origin
    }}>
    <App />

    </Auth0Provider>
  </StrictMode>,
)
