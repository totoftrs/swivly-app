import { createContext, useReducer, useEffect } from "react";
import type { AuthResponse, LoginCredentials, RegisterCredentials, User } from "../types/auth.types";
import { login, logout, register } from "../services/authService";

type AuthState = {
    user: User | null
    token: string | null
    isLoading: boolean
    isInitialized: boolean
    error: string | null
}

type Action =
    | { type: 'LOGIN_SUCCESS'; payload: AuthResponse }
    | { type: 'REGISTER_SUCCESS'; payload: AuthResponse }
    | { type: 'LOGOUT' }
    | { type: 'SET_LOADING'; payload: boolean }
    | { type: 'SET_ERROR'; payload: string }
    | { type: 'INIT_COMPLETE' }

export type AuthContextType = AuthState & {
    handleLogin: (credentials: LoginCredentials) => Promise<void>
    handleRegister: (credentials: RegisterCredentials) => Promise<void>
    handleLogout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | null>(null)

const initialState: AuthState = {
    user: null,
    token: null,
    isLoading: false,
    isInitialized: false,
    error: null,
}

export const authReducer = (state: AuthState, action: Action): AuthState => {
    switch (action.type) {
        case 'LOGIN_SUCCESS':
        case 'REGISTER_SUCCESS':
            return { ...state, user: action.payload.user, token: action.payload.token, error: null }
        case 'LOGOUT':
            return { ...initialState }
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload }
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false }
        case 'INIT_COMPLETE':
            return { ...state, isInitialized: true }
    }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(authReducer, initialState)

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            dispatch({ type: 'LOGIN_SUCCESS', payload: { token, user: JSON.parse(localStorage.getItem('user') ?? 'null') } })
        }
        dispatch({ type: 'INIT_COMPLETE' })
    }, [])

    const handleLogin = async (credentials: LoginCredentials) => {
        dispatch({ type: 'SET_LOADING', payload: true })
        try {
            const data = await login(credentials)
            dispatch({ type: 'LOGIN_SUCCESS', payload: data })
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))
        } catch (e: unknown) {
            dispatch({ type: 'SET_ERROR', payload: e instanceof Error ? e.message : "Une erreur est survenue" })
        } finally {
            dispatch({ type: 'SET_LOADING', payload: false })
        }
    }

    const handleRegister = async (credentials: RegisterCredentials) => {
        dispatch({ type: 'SET_LOADING', payload: true })
        try {
            const data = await register(credentials)
            dispatch({ type: 'REGISTER_SUCCESS', payload: data })
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))
        } catch (e: unknown) {
            dispatch({ type: 'SET_ERROR', payload: e instanceof Error ? e.message : "Une erreur est survenue" })
        } finally {
            dispatch({ type: 'SET_LOADING', payload: false })
        }
    }

    const handleLogout = async () => {
        dispatch({ type: 'SET_LOADING', payload: true })
        try {
            if (!state.token) return
            await logout(state.token)
            dispatch({ type: 'LOGOUT' })
            localStorage.removeItem('token')
            localStorage.removeItem('user')
        } catch (e: unknown) {
            dispatch({ type: 'SET_ERROR', payload: e instanceof Error ? e.message : "Une erreur est survenue" })
        } finally {
            dispatch({ type: 'SET_LOADING', payload: false })
        }
    }

    return (
        <AuthContext.Provider value={{ ...state, handleLogin, handleRegister, handleLogout }}>
            {children}
        </AuthContext.Provider>
    )
}
