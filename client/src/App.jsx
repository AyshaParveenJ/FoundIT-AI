import { Toaster } from 'react-hot-toast'
import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import ReportItem from './pages/ReportItem'
import MyReports from './pages/MyReports'
import SmartMatches from './pages/SmartMatches'
function App() {
  return (
    <>
    <Toaster position="top-right" />
    <Routes>
      <Route path="/" element={
        <DashboardLayout><Dashboard /></DashboardLayout>
      } />

      <Route path="/explore" element={
        <DashboardLayout><Explore /></DashboardLayout>
      } />

      <Route path="/report" element={
        <DashboardLayout><ReportItem /></DashboardLayout>
      } />

      <Route path="/my-reports" element={
        <DashboardLayout><MyReports /></DashboardLayout>
      } />
      <Route path="/matches" element={
  <DashboardLayout><SmartMatches /></DashboardLayout>
} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  )
}

export default App
