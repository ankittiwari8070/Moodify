import { getSong } from "../service/song.api";
import { useContext } from "react";
import { SongContext } from "../Song.context";


export const useSong = () => {
    const context = useContext(SongContext) || {}

    const {
        currentSongIndex,
        loading,
        setCurrentSongIndex,
        setShouldAutoPlay,
        setLoading,
        setSongs,
        song,
        songs,
        shouldAutoPlay
    } = context

    const safeSongs = Array.isArray(songs) ? songs : []

    async function handleGetSong({ mood }) {
        setLoading(true)
        try {
            const data = await getSong({ mood })
            const nextSongs = data.songs?.length ? data.songs : data.song ? [ data.song ] : []
            const selectedSongId = data.song?._id || data.song?.url
            const selectedIndex = nextSongs.findIndex((item) => (item._id || item.url) === selectedSongId)

            if (nextSongs.length) {
                setSongs(nextSongs)
                setCurrentSongIndex(selectedIndex >= 0 ? selectedIndex : 0)
                setShouldAutoPlay(true)
            }
        } finally {
            setLoading(false)
        }
    }

    function selectSong(songId) {
        const index = safeSongs.findIndex((item) => (item._id || item.url) === songId)
        if (index >= 0) {
            setCurrentSongIndex(index)
            setShouldAutoPlay(true)
        }
    }

    function playNextSong() {
        if (!safeSongs.length) return
        setShouldAutoPlay(true)
        setCurrentSongIndex((currentIndex) => (currentIndex + 1) % safeSongs.length)
    }

    function playPreviousSong() {
        if (!safeSongs.length) return
        setShouldAutoPlay(true)
        setCurrentSongIndex((currentIndex) => (currentIndex - 1 + safeSongs.length) % safeSongs.length)
    }

    function clearAutoPlayRequest() {
        setShouldAutoPlay(false)
    }

    return ({
        clearAutoPlayRequest,
        currentSongIndex,
        handleGetSong,
        loading,
        playNextSong,
        playPreviousSong,
        selectSong,
        song,
        songs: safeSongs,
        shouldAutoPlay,
    })

}
