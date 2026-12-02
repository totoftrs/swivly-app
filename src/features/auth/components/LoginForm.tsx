import { useState } from "react"
import type { LoginCredentials } from "../types/auth.types"
import styles from "./LoginForm.module.css"
import { Link } from "react-router-dom"

type LoginFormProps = {
     handleLogin: (credentials: LoginCredentials) => Promise<void>
}

export const LoginForm = ({handleLogin}: LoginFormProps) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        await handleLogin({email, password})
        setEmail('')
        setPassword('')
    }
    return (
        <div className={styles.modal}>
            <div className={styles.title}>Login</div>
            <div className={styles.subtitle}>Add your details below to get back into the app</div>
            <form className={styles.formGroup} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                    <label htmlFor="email">Email address</label>
                    <input id="email" type="email" value={email} onChange={(e) => setEmail(e.currentTarget.value)}/>
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" value={password} onChange={(e) => setPassword(e.currentTarget.value)}/>
                </div>
                <button className={styles.button} type="submit">Login</button>
            </form>
            <div className={styles.textCreateAccount}>Don’t have an account? <Link to={'/register'}>Create account</Link></div>
        </div>
    )
}