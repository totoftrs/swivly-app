import { useState } from "react"
import type { RegisterCredentials } from "../types/auth.types"
import styles from "./RegisterForm.module.css"
import { Link } from "react-router-dom"

type RegisterFormProps = {
     handleRegister: (credentials: RegisterCredentials) => Promise<void>
}

export const RegisterForm = ({handleRegister}: RegisterFormProps) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [verifyPassword, setVerifyPassword] = useState('')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        await handleRegister({email, password, verifyPassword})
        setEmail('')
        setPassword('')
        setVerifyPassword('')
    }
    return (
        <div className={styles.modal}>
            <div className={styles.title}>Create account</div>
            <div className={styles.subtitle}>Let’s get you started sharing your links!</div>
            <form className={styles.formGroup} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                    <label htmlFor="email">Email address</label>
                    <input id="email" type="email" value={email} onChange={(e) => setEmail(e.currentTarget.value)}/>
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" value={password} onChange={(e) => setPassword(e.currentTarget.value)}/>
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="verify-password">Verify Password</label>
                    <input id="verify-password" type="password" value={verifyPassword} onChange={(e) => setVerifyPassword(e.currentTarget.value)}/>
                </div>
                <button className={styles.button} type="submit">Create new account</button>
            </form>
            <div className={styles.textCreateAccount}>Already have an account? <Link to={'/login'}>Login</Link></div>
        </div>
    )
}