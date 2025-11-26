import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useUserStore } from "../store/useUserStore"
import "./Register.css"
import Input from "../components/Input"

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
            setError(error.response.data.error)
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

                <form id="register-form">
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

                    <div className="form-error">Введите корректный email</div>

                    <div className="form-group">
                        <label className="form-label">Пароль</label>
                        <input 
                            type="password" 
                            className="form-input" 
                            name="password"
                            placeholder="Введите пароль"
                            minLength="6"
                            required
                            autoComplete="new-password"
                        ></input>
                        <div className="password-strength">
                            <div className="password-strength-bar" id="password-strength-bar"></div>
                        </div>
                        <div className="form-hint">Минимум 6 символов</div>
                        <div className="form-error">Пароль должен быть не менее 6 символов</div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Подтверждение пароля</label>
                        <input 
                            type="password" 
                            className="form-input" 
                            name="confirmPassword"
                            placeholder="Повторите пароль"
                            required
                            autoComplete="new-password"
                        ></input>
                        <div className="form-error">Пароли не совпадают</div>
                    </div>

                    <button type="submit" className="btn-submit">Зарегистрироваться</button>
                </form>

                <div className="auth-divider">или</div>

                <div className="auth-link">
                    Уже есть аккаунт? <a href="/login">Войти</a>
                </div>
            </div>
        </>
    )
}

export default SignUp