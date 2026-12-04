import './App.css'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import ProtectedRoute from './auth/ProtectedRoute.jsx'
import AppLayout from './pages/AppLayout.jsx'
import FollowUps from './pages/followups.jsx'
import Policies from './pages/policies.jsx'
import Imports from './pages/imports.jsx'
import Settings from './pages/Settings.jsx'
import Dashboard from './pages/Dashboard.jsx'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path='/' element={<ProtectedRoute/>}>
        <Route element={<AppLayout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path='follow-ups' element={<FollowUps/>}/>
          <Route path='policies' element={<Policies/>}/>
          <Route path='import' element={<Imports/>}/>
          <Route path='settings' element={<Settings/>}/>
        </Route>
      </Route>
    </Routes>
  )
}

export default App
