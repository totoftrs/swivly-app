import { useEffect, useState } from "react"
import { login, logout, register } from "../services/authService"
import type { LoginCredentials, RegisterCredentials, User } from "../types/auth.types"

export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const savedToken = localStorage.getItem('token')
        if (savedToken) {
            setToken(savedToken)
        }
    }, [])

    const handleLogin = async ({ email, password }: LoginCredentials) => {
        setIsLoading(true)
        try {
            const data = await login({ email, password })
            setUser(data.user)
            setToken(data.token)
            localStorage.setItem('token', data.token)

        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : "Une erreur est survenue")
        } finally {
            setIsLoading(false)
        }
    }

    const handleRegister = async ({ email, password, verifyPassword }: RegisterCredentials) => {
        setIsLoading(true)
        try {
            const data = await register({ email, password, verifyPassword })
            setUser(data.user)
            setToken(data.token)
            localStorage.setItem('token', data.token)
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : "Une erreur est survenue")
        } finally {
            setIsLoading(false)
        }
    }

    const handleLogout = async () => {
        setIsLoading(true)
        try {

            if (!token) return
            await logout(token)
            setToken(null)
            setUser(null)
            localStorage.removeItem('token')
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : "Une erreur est survenue")
        } finally {
            setIsLoading(false)
        }
    }

    return { user, token, isLoading, error, handleLogin, handleRegister, handleLogout }
}