import { Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import LandingPage from './LandingPage.jsx'

// Shared by the browser entry (main.jsx) and the build-time prerender
// (entry-server.jsx), so both produce the same markup.
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/predict" element={<App />} />
    </Routes>
  )
}
