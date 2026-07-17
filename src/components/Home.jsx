import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentTrack, toggleLike } from '../features/player/playerSlice';
import { addToPlaylist } from '../features/playlist/playlistSlice';

const CATEGORIES = [
  { title: 'Rock Classics', artist: 'Queen' },
  { title: 'Pop Culture', artist: 'Katy Perry' },
  { title: '#HipHop', artist: 'Eminem' },
];

const API_URL = 'https://striveschool-api.herokuapp.com/api/deezer/search?q=';

function Home() {
  const [categoriesData, setCategoriesData] = useState({});
  const dispatch = useDispatch();
  const likedSongs = useSelector((state) => state.player.likedSongs);
  const searchQuery = useSelector((state) => state.search.query);
  const searchResults = useSelector((state) => state.search.results);
  const playlists = useSelector((state) => state.playlist.playlists);
  const playlistNames = Object.keys(playlists);

  useEffect(() => {
    CATEGORIES.forEach((cat) => {
      fetch(API_URL + cat.artist)
        .then((res) => res.json())
        .then((data) => {
          setCategoriesData((prev) => ({
            ...prev,
            [cat.title]: data.data.slice(0, 4),
          }));
        })
        .catch((err) => console.error('Errore fetch:', err));
    });
  }, []);

  const handlePlay = (track, list) => {
    dispatch(setCurrentTrack({ track, queue: list }));
  };

  const handleLike = (e, trackId) => {
    e.stopPropagation();
    dispatch(toggleLike(trackId));
  };

  const handleAddToPlaylist = (e, track) => {
    e.stopPropagation();
    if (playlistNames.length === 0) {
      window.alert('Crea prima una playlist dalla sidebar!');
      return;
    }
    const choice = window.prompt(
      `A quale playlist vuoi aggiungere "${track.title}"?

Disponibili: ${playlistNames.join(', ')}`
    );
    if (choice && playlistNames.includes(choice.trim())) {
      dispatch(addToPlaylist({ playlistName: choice.trim(), track }));
    } else if (choice) {
      window.alert('Playlist non trovata, controlla il nome esatto.');
    }
  };

  const renderTrackCard = (track, list) => (
    <div key={track.id} className="track-card" onClick={() => handlePlay(track, list)}>
      <img src={track.album.cover_medium} alt={track.title} />
      <p>Track: "{track.title}"</p>
      <p>Artist: {track.artist.name}</p>
      <span
        onClick={(e) => handleLike(e, track.id)}
        className={likedSongs.includes(track.id) ? 'liked' : ''}
      >
        ♥
      </span>
      <span onClick={(e) => handleAddToPlaylist(e, track)} className="add-btn">
        +
      </span>
    </div>
  );

  if (searchQuery.trim() !== '') {
    return (
      <main className="home">
        <section>
          <h2>Search Results</h2>
          <div className="track-row">
            {searchResults.map((track) => renderTrackCard(track, searchResults))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="home">
      {CATEGORIES.map((cat) => (
        <section key={cat.title}>
          <h2>{cat.title}</h2>
          <div className="track-row">
            {(categoriesData[cat.title] || []).map((track) =>
              renderTrackCard(track, categoriesData[cat.title])
            )}
          </div>
        </section>
      ))}
    </main>
  );
}

export default Home;