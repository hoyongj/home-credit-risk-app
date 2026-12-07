import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import AppRoutes from './AppRoutes.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
)

// Production builds ship pre-rendered HTML (see prerender.js), so React
// attaches to it. If the server sent HTML for a different route (an SPA
// fallback), or in `npm run dev` where the root is empty, render from scratch.
if (container.dataset.route === window.location.pathname.replace(/(.)\/$/, '$1')) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
