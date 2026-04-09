import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid rgba(168,255,62,0.2)',
            fontFamily: '"Barlow Condensed", sans-serif',
            fontSize: '0.9rem',
            letterSpacing: '0.5px',
          },
          success: { iconTheme: { primary: '#A8FF3E', secondary: '#0d0d0d' } },
          error:   { iconTheme: { primary: '#ff4444', secondary: '#fff' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
