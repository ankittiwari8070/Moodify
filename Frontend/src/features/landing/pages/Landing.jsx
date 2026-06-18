import { Link } from 'react-router'
import heroImage from '../../../assets/hero.png'
import './landing.scss'

const Landing = () => {
    return (
        <main className="landing-page">
            <nav className="landing-nav">
                <Link className="landing-brand" to="/">
                    <span className="landing-brand__mark">
                        <span />
                        <span />
                        <span />
                    </span>
                    <span>Moodify</span>
                </Link>

                <div className="landing-nav__actions">
                    <Link to="/login">Login</Link>
                    <Link className="landing-nav__button" to="/register">Register</Link>
                </div>
            </nav>

            <section className="landing-hero">
                <img className="landing-hero__art" src={heroImage} alt="" />
                <div className="landing-hero__content">
                    <p className="landing-hero__eyebrow">AI music for your mood</p>
                    <h1>Moodify</h1>
                    <p>
                        Detect your expression, understand your mood, and instantly get music
                        recommendations that match how you feel.
                    </p>

                    <div className="landing-hero__actions">
                        <Link className="landing-button landing-button--primary" to="/register">
                            Create account
                        </Link>
                        <Link className="landing-button landing-button--secondary" to="/login">
                            Login
                        </Link>
                    </div>
                </div>
            </section>

            <section className="landing-features" aria-label="Moodify features">
                <article>
                    <span>01</span>
                    <h2>Capture expression</h2>
                    <p>Your webcam reads happy, sad, surprised, or neutral moods after login.</p>
                </article>
                <article>
                    <span>02</span>
                    <h2>Analyze mood</h2>
                    <p>Moodify turns that emotion into a clear mood profile and timeline.</p>
                </article>
                <article>
                    <span>03</span>
                    <h2>Play matched songs</h2>
                    <p>The app recommends a playlist and opens a rich music dashboard for listening.</p>
                </article>
            </section>
        </main>
    )
}

export default Landing
