import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import { BrowserRouter } from "react-router";
import App from './App.jsx'
import { AuthProvider } from './Contexts/AuthContext'
import { CartProvider } from "./Contexts/CartContext"
import { AdminAuthProvider } from "./Contexts/Adminauthcontext.jsx"
import './i18n/i18n'
import { ThemeProvider } from "./Contexts/ThemeContext"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AdminAuthProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </AdminAuthProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)