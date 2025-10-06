import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Te from './Te.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Te/>
  </StrictMode>,
)
