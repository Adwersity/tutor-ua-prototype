import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
 import './index.css' // Видаляємо/коментуємо, оскільки використовуємо CDN
import App from './App.tsx'
 import "./styles/globals.css"; // Видаляємо/коментуємо, оскільки використовуємо CDN


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)