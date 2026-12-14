
import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'

function App() {
  return (
    <Routes>
      <Route path="/" element={
        <DashboardLayout><Dashboard /></DashboardLayout>
      } />

      <Route path="/explore" element={
        <DashboardLayout><Explore /></DashboardLayout>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
