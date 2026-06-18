import { useState } from 'react'
import "../style/login.scss"
import FormGroup from '../components/FormGroup'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router'

const Login = () => {

    const { loading, handleLogin } = useAuth()

    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")

    async function handleSubmit(e) {
        e.preventDefault()
        await handleLogin({ email, password })
        navigate("/app")
    }

    return (
        <main className="login-page">
            <section className="auth-shell">
                <div className="auth-shell__panel auth-shell__panel--intro">
                    <Link className="auth-brand" to="/">
                        <span className="auth-brand__mark">
                            <span />
                            <span />
                            <span />
                        </span>
                        <span>Moodify</span>
                    </Link>

                    <p className="auth-shell__eyebrow">Welcome back</p>
                    <h1>Log in to your mood-powered music space.</h1>
                    <p className="auth-shell__copy">
                        Pick up where you left off, detect your expression, and jump back into
                        playlists shaped around your current vibe.
                    </p>

                    <div className="auth-shell__highlights">
                        <div>
                            <strong>Expression capture</strong>
                            <span>Camera-assisted mood detection after login.</span>
                        </div>
                        <div>
                            <strong>Instant recommendations</strong>
                            <span>Matched songs and a listening dashboard in one flow.</span>
                        </div>
                    </div>
                </div>

                <div className="auth-shell__panel auth-shell__panel--form">
                    <div className="auth-card">
                        <p className="auth-card__eyebrow">Login</p>
                        <h2>Enter your account</h2>
                        <p className="auth-card__copy">Use your email and password to continue.</p>

                        <form onSubmit={handleSubmit}>
                            <FormGroup
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                label="Email"
                                placeholder="Enter your email"
                                type="email"
                            />
                            <FormGroup
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                label="Password"
                                placeholder="Enter your password"
                                type="password"
                            />
                            <button className='button auth-card__button' type="submit">
                                {loading ? "Signing in..." : "Login"}
                            </button>
                        </form>

                        <p className="auth-card__switch">
                            Don&apos;t have an account? <Link to="/register">Register here</Link>
                        </p>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Login
