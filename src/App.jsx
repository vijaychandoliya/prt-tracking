import { Navigate, Route, Routes } from 'react-router-dom'
import AdminPortalPage from './pages/AdminPortalPage'
import HomePage from './pages/HomePage'
import PmPortalPage from './pages/PmPortalPage'
import ResourcePortalPage from './pages/ResourcePortalPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/resource" element={<ResourcePortalPage />} />
      <Route path="/pm" element={<PmPortalPage />} />
      <Route path="/admin" element={<AdminPortalPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
