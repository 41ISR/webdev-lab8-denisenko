import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useUserStore } from "../store/useUserStore"
import "./Register.css"
import Input from "../components/Input"
import { api } from "../api/api"
import Button from "../components/Button"

const SignUp = () => {
    const [error, setError] = useState("")
    const navigate = useNavigate()
    const { setSession } = useUserStore()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (e.target.password.value !== e.target.password2.value) {
            setError("Пароли не совпадают")
            return
        }

        const user = {
            username: e.target.username.value,
            email: e.target.email.value,
            password: e.target.password.value
        }

        try {
            const data = await api.registerUser(user)
            setSession(data.data)
            navigate("/")
        } catch (error) {
            
            console.error(error)
        }
    }

    return (
        <>
            <div className="auth-container">
                <div className="auth-header">
                    <div className="auth-icon">👤</div>
                    <h1 className="auth-title">Регистрация</h1>
                    <p className="auth-subtitle">Создайте новый аккаунт</p>
                </div>

                <div className="alert alert-error" id="error-alert">
                    Такое имя пользователя уже занято
                </div>

                <form id="register-form" onSubmit={handleSubmit}>
                    <Input 
                        id="username" 
                        name="username" 
                        type="text" 
                        className="form-input"
                        label="Имя пользователя" 
                        required
                        placeholder="Введите имя пользователя"
                        
                    />
                    <div className="form-hint">Минимум 3 символа</div>
                    <div className="form-error">Имя пользователя должно быть не менее 3 символов</div>
                    
                    <Input 
                        id="email" 
                        name="email" 
                        type="email" 
                        className="form-input"
                        label="Email (необязательно)" 
                        placeholder="example@email.com"
                        autoComplete="email"
                    />

                    <Input 
                        id="password" 
                        name="password" 
                        type="password" 
                        className="form-input"
                        label="Пароль" 
                        placeholder="Введите пароль"
                        autoComplete="new-password"
                    />

                    <Input 
                        id="password2" 
                        name="password2" 
                        type="password" 
                        className="form-input"
                        label="Подтверждение пароля" 
                        placeholder="Повторите пароль"
                        autoComplete="new-password"
                    />


                    <Button className="btn-submit">Зарегистрироваться</Button>
                </form>

                <div className="auth-divider">или</div>

                <div className="auth-link">
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </div>
            </div>
        </> 
    )
}

export default SignUp