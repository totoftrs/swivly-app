import type { LoginCredentials, RegisterCredentials, AuthResponse } from '../types/auth.types'

export const login = async ({ email, password }: LoginCredentials): Promise<AuthResponse> => {

    const response = await fetch("URL", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })

    if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
    }

    return response.json()
}

export const register = async ({ email, password, verifyPassword }: RegisterCredentials): Promise<AuthResponse> => {

    const response = await fetch("URL", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password, verifyPassword })
    })

    if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
    }

    return response.json()
}

export const logout = async (token: string): Promise<void> => {

    const response = await fetch("URL", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`
        },
    })

    if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
    }

}