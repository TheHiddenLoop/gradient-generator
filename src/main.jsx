import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GradientProvider } from './context/GradientContxt.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GradientProvider>
      <App />
    </GradientProvider>
  </StrictMode>,
)
