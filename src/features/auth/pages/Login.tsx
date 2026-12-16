import { LoginForm } from "../components/LoginForm"
import { useAuth } from "../hooks/useAuth"

export const Login = () => {
    const {handleLogin} = useAuth()
    return (
        <div className="wrapper">
            <h1>Swivly</h1>
            <LoginForm handleLogin={handleLogin}/>
        </div>
    )
}