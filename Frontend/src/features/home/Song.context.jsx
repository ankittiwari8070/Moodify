import { createContext } from "react";
import { useState } from "react";

export const SongContext = createContext()

const DEFAULT_SONG = {
    url: "https://ik.imagekit.io/47vvpdesd/cohort-2/moodify/songs/Angaaron__From__Pushpa_2_The_Rule____DownloadMing.WS__yJGsU9TlW.mp3",
    posterUrl: "https://ik.imagekit.io/47vvpdesd/cohort-2/moodify/posters/Angaaron__From__Pushpa_2_The_Rule____DownloadMing.WS__sflH1p6EM.jpeg",
    title: "Angaaron",
    mood: "happy",
}

export const SongContextProvider = ({ children }) => {

    const [ songs, setSongs ] = useState([ DEFAULT_SONG ])
    const [ currentSongIndex, setCurrentSongIndex ] = useState(0)
    const [ shouldAutoPlay, setShouldAutoPlay ] = useState(false)

    const [ loading, setLoading ] = useState(false)

    const song = songs[ currentSongIndex ] || null

    return (
        <SongContext.Provider
            value={{
                currentSongIndex,
                loading,
                setCurrentSongIndex,
                setShouldAutoPlay,
                setLoading,
                setSongs,
                song,
                songs,
                shouldAutoPlay
            }}
        >
            {children}
        </SongContext.Provider>
    )

}

