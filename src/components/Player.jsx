import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { togglePlay, playNext, playPrevious } from '../features/player/playerSlice';

function Player() {
  const dispatch = useDispatch();
  const currentTrack = useSelector((state) => state.player.currentTrack);
  const isPlaying = useSelector((state) => state.player.isPlaying);
  const audioRef = useRef(null);

  // Quando cambia la canzone, carica il nuovo preview e fai partire l'audio
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      audioRef.current.src = currentTrack.preview;
      audioRef.current.play().catch(() => {});
    }
  }, [currentTrack]);

  // Quando cambia isPlaying (bottone play/pausa), aggiorna l'audio di conseguenza
  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  if (!currentTrack) {
    return (
      <footer className="player">
        <span>Nessuna canzone in riproduzione</span>
      </footer>
    );
  }

  return (
    <footer className="player">
      <audio
        ref={audioRef}
        onEnded={() => dispatch(playNext())}
      />
      <img src={currentTrack.album?.cover_small} alt={currentTrack.title} />
      <div className="player-info">
        <span className="player-title">{currentTrack.title}</span>
        <span className="player-artist">{currentTrack.artist?.name}</span>
      </div>
      <div className="player-controls">
        <button onClick={() => dispatch(playPrevious())}>⏮</button>
        <button onClick={() => dispatch(togglePlay())}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button onClick={() => dispatch(playNext())}>⏭</button>
      </div>
    </footer>
  );
}

export default Player;