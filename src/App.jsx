import './App.css'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './auth/ProtectedRoute'
import AppLayout from './pages/AppLayout'
import FollowUps from './pages/followups'
import Policies from './pages/policies'
import Imports from './pages/imports'
import Settings from './pages/Settings'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      {/* <Route path="/" element={
        <ProtectedRoute state={{from:location}}>
          <AppLayout/>
        </ProtectedRoute>
      } /> */}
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
