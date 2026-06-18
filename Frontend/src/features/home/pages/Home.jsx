import { useContext, useState } from 'react'
import FaceExpression from '../../Expression/components/FaceExpression'
import Player from '../components/Player'
import { useSong } from '../hooks/useSong'
import { AuthContext } from '../../auth/auth.context'
import { logout } from '../../auth/services/auth.api'
import './home.scss'

const MOOD_DETAILS = {
    happy: {
        title: 'happy',
        emoji: '\u{1F604}',
        match: 96,
        tone: 'Bright, upbeat, ready for replay.'
    },
    sad: {
        title: 'sad',
        emoji: '\u{1F614}',
        match: 88,
        tone: 'Soft, reflective, easy on the edges.'
    },
    surprised: {
        title: 'surprised',
        emoji: '\u{1F632}',
        match: 91,
        tone: 'Electric, curious, full of lift.'
    },
    neutral: {
        title: 'neutral',
        emoji: '\u{1F610}',
        match: 82,
        tone: 'Balanced, clean, and steady.'
    }
}

const DEFAULT_HISTORY = [
    { mood: 'happy', time: '06:36 PM' },
    { mood: 'neutral', time: '06:34 PM' }
]

const normalizeMood = (mood = 'neutral') => mood.toLowerCase()

const Home = () => {
    const { user, setUser, setLoading } = useContext(AuthContext)
    const {
        currentSongIndex,
        song,
        songs,
        loading,
        handleGetSong,
        selectSong
    } = useSong()
    const [ moodHistory, setMoodHistory ] = useState(DEFAULT_HISTORY)

    const activeMood = normalizeMood(song?.mood || moodHistory[ 0 ]?.mood || 'neutral')
    const mood = MOOD_DETAILS[ activeMood ] || MOOD_DETAILS.neutral
    const safeSongs = Array.isArray(songs) ? songs : []
    const playlist = safeSongs.length ? safeSongs : song ? [ song ] : []
    const displayName = user?.username || user?.email?.split('@')[ 0 ] || 'listener'

    async function handleExpression(expression) {
        if (!expression) return

        const detectedMood = normalizeMood(expression)
        const now = new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        })

        setMoodHistory((history) => [
            { mood: detectedMood, time: now },
            ...history
        ].slice(0, 5))

        await handleGetSong({ mood: detectedMood })
    }

    async function handleLogout() {
        setLoading(true)
        try {
            await logout()
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="moodify-page">
            <header className="moodify-header">
                <div className="moodify-brand" aria-label="Moodify">
                    <span className="moodify-brand__mark">
                        <span />
                        <span />
                        <span />
                    </span>
                    <span>Moodify</span>
                </div>

                <div className="moodify-user">
                    <div>
                        <strong>{displayName}</strong>
                        <button type="button" onClick={handleLogout}>logout</button>
                    </div>
                    <span className="moodify-user__avatar">{displayName.charAt(0).toUpperCase()}</span>
                </div>
            </header>

            <div className="moodify-dashboard">
                <aside className="moodify-dashboard__capture">
                    <FaceExpression
                        onClick={handleExpression}
                        isLoading={loading}
                    />
                </aside>

                <section className="moodify-dashboard__main" aria-label="Mood dashboard">
                    <section className={`mood-card mood-card--${activeMood}`}>
                        <div className="mood-card__copy">
                            <span>Current mood analysis</span>
                            <h1>{mood.title}</h1>
                            <div className="mood-card__meter" aria-label={`${mood.match}% match`}>
                                <span style={{ width: `${mood.match}%` }} />
                            </div>
                            <p>{mood.match}% match</p>
                        </div>
                        <div className="mood-card__face" aria-hidden="true">{mood.emoji}</div>
                    </section>

                    <section className="history-panel">
                        <div className="section-heading">
                            <div>
                                <span>Mood history</span>
                                <h2>Today's timeline</h2>
                            </div>
                            <strong>Live</strong>
                        </div>

                        <div className="history-tabs" aria-label="Timeline range">
                            <button className="active" type="button">Today</button>
                            <button type="button">7 days</button>
                        </div>

                        <ul className="history-list">
                            {moodHistory.map((entry, index) => {
                                const details = MOOD_DETAILS[ normalizeMood(entry.mood) ] || MOOD_DETAILS.neutral

                                return (
                                    <li key={`${entry.mood}-${entry.time}-${index}`}>
                                        <span className={`history-list__dot history-list__dot--${normalizeMood(entry.mood)}`} />
                                        <span aria-hidden="true">{details.emoji}</span>
                                        <strong>{details.title}</strong>
                                        <time>{entry.time}</time>
                                    </li>
                                )
                            })}
                        </ul>
                    </section>

                    <Player />
                </section>

                <aside className="playlist-panel">
                    <div className="section-heading">
                        <div>
                            <span>AI recommended</span>
                            <h2>Playlist for you</h2>
                        </div>
                    </div>

                    <div className="playlist-search">
                        {playlist.length} {playlist.length === 1 ? 'track' : 'tracks'} in this mood
                    </div>

                    <ul className="playlist-list">
                        {playlist.map((item, index) => {
                            const details = MOOD_DETAILS[ normalizeMood(item.mood) ] || MOOD_DETAILS.neutral
                            const isActive = index === currentSongIndex

                            return (
                                <li key={item._id || `${item.title}-${index}`}>
                                    <button
                                        className={`playlist-list__button ${isActive ? 'is-active' : ''}`}
                                        onClick={() => selectSong(item._id || item.url)}
                                        type="button"
                                    >
                                        {item.posterUrl ? (
                                            <img src={item.posterUrl} alt="" />
                                        ) : (
                                            <span className={`playlist-list__art playlist-list__art--${normalizeMood(item.mood)}`}>
                                                {details.emoji}
                                            </span>
                                        )}
                                        <div>
                                            <strong>{item.title}</strong>
                                            <p>{isActive ? 'Now playing' : 'Click to play'}</p>
                                        </div>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>

                    <div className="playlist-panel__note">
                        <span>{mood.emoji}</span>
                        <p>{mood.tone}</p>
                    </div>
                </aside>
            </div>
        </main>
    )
}

export default Home
