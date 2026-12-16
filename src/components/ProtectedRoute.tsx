import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../features/auth/hooks/useAuth"

export const ProtectedRoute = () => {

    const { token, isInitialized } = useAuth()

    if (!isInitialized) return <div>Loading...</div>
    if (!token) return <Navigate to='/login'/>
    return <Outlet />
}