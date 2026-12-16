import { useContext } from "react"

import { AuthContext } from "../context/AuthContext"

export const useAuth = () => {

    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used within AuthProvider')
    const { user, token, isLoading, isInitialized, error, handleLogin, handleRegister, handleLogout } = context

    return { user, token, isLoading, isInitialized, error, handleLogin, handleRegister, handleLogout }
}