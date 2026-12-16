import { RegisterForm } from "../components/RegisterForm"
import { useAuth } from "../hooks/useAuth"

export const CreateAccount = () => {
    const { handleRegister } = useAuth()
    return (
        <div className="wrapper">
            <h1>Swivly</h1>
            <RegisterForm handleRegister={handleRegister} />
        </div>
    )
}