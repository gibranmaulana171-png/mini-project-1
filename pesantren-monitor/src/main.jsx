import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../style.css'   // ← style utama dari root project
import './index.css'        // ← override / tambahan React-specific
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
