import { useState } from 'react'
import "../style/register.scss"
import FormGroup from '../components/FormGroup'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router'

const Register = () => {

    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")

    const navigate = useNavigate()

    const { loading, handleRegister } = useAuth()

    async function handleSubmit(e) {
        e.preventDefault()

        await handleRegister({ username, password, email })

        navigate('/app')

    }

    return (
        <main className="register-page">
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

                    <p className="auth-shell__eyebrow">New here</p>
                    <h1>Create your Moodify account and tune in faster.</h1>
                    <p className="auth-shell__copy">
                        Join the app, detect your mood from your expression, and unlock playlists
                        that feel personal from the very first session.
                    </p>

                    <div className="auth-shell__highlights">
                        <div>
                            <strong>Personal dashboard</strong>
                            <span>Track recent moods and listen from one polished space.</span>
                        </div>
                        <div>
                            <strong>Music matched to emotion</strong>
                            <span>Recommendations shift with happy, sad, surprised, or neutral moods.</span>
                        </div>
                    </div>
                </div>

                <div className="auth-shell__panel auth-shell__panel--form">
                    <div className="auth-card">
                        <p className="auth-card__eyebrow">Register</p>
                        <h2>Start your account</h2>
                        <p className="auth-card__copy">Set up your profile to access the Moodify dashboard.</p>

                        <form onSubmit={handleSubmit}>
                            <FormGroup
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                label="Name"
                                placeholder="Enter your name"
                            />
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
                                {loading ? "Creating account..." : "Register"}
                            </button>
                        </form>

                        <p className="auth-card__switch">
                            Already have an account? <Link to="/login">Login here</Link>
                        </p>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Register
