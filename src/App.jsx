import './App.css'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './auth/ProtectedRoute'
import AppLayout from './pages/AppLayout'
import FollowUps from './pages/Followups'
import Policies from './pages/Policies'
import Imports from './pages/Imports'
import Settings from './pages/Settings'
import Dashboard from './pages/Dashboard'
import PolicyForm from './pages/PolicyForm'
import Spinner from './components/Loading'
import { DEFAULT_PRESET } from './config/followUpPresets'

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

          <Route path='policies/new' element={<PolicyForm/>}/>
        </Route>
      </Route>
      {/* <Route path='loading' element={<div className='w-screen h-screen'><Spinner/></div>}/> */}
    </Routes>
  )
}

export default App
