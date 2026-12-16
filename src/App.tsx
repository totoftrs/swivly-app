import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import { Login } from './features/auth/pages/Login'
import { CreateAccount } from './features/auth/pages/CreateAccount'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Layout } from './components/Layout'
import { Links } from './features/links/pages/Links'
import { ProfileDetails } from './features/profile/pages/ProfileDetails'
import { Preview } from './features/preview/pages/Preview'
import { LinksProvider } from './features/links/context/LinksContext'
import { ProfileProvider } from './features/profile/context/ProfileContext'
import { AuthProvider } from './features/auth/context/AuthContext'

function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <LinksProvider>
          <ProfileProvider>
            <Routes>
              <Route element={<ProtectedRoute />}>
                <Route path='/preview' element={<Preview />} />
                <Route element={<Layout />}>
                  <Route path='/' element={<Navigate to={'/links'} />} />
                  <Route path='/links' element={<Links />} />
                  <Route path='/profile-details' element={<ProfileDetails />} />
                </Route>
              </Route>
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<CreateAccount />} />
            </Routes>
          </ProfileProvider>
        </LinksProvider>
      </AuthProvider>

    </BrowserRouter>
  )
}

export default App
