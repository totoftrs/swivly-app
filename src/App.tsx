import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import { Login } from './features/auth/pages/Login'
import { CreateAccount } from './features/auth/pages/CreateAccount'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Layout } from './components/Layout'
import { Links } from './features/links/pages/Links'
import { ProfileDetails } from './features/profile/pages/ProfileDetails'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />} >
            <Route path='/' element={<Navigate to={'/links'} />} />
            <Route path='/links' element={<Links />}/>
            <Route path='/profile-details' element={<ProfileDetails />} />
            <Route path='/preview' />
          </Route>
        </Route>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<CreateAccount />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
