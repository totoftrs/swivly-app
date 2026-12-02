export type User = {
    id: number
    email: string
    username?: string
    firstName?: string
    lastName?: string
    avatarUrl?: string
}

export type LoginCredentials = {
    email: string
    password: string
}

export interface RegisterCredentials extends LoginCredentials {
    verifyPassword : string
}

export type AuthResponse = {
    token: string
    user: User
}