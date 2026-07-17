import { useDispatch, useSelector } from 'react-redux';
import { setQuery, setResults } from '../features/search/searchSlice';
import { createPlaylist } from '../features/playlist/playlistSlice';

const API_URL = 'https://striveschool-api.herokuapp.com/api/deezer/search?q=';

function Sidebar() {
  const dispatch = useDispatch();
  const playlists = useSelector((state) => state.playlist.playlists);

  const handleSearch = (e) => {
    const text = e.target.value;
    dispatch(setQuery(text));

    if (text.trim() === '') {
      dispatch(setResults([]));
      return;
    }

    fetch(API_URL + text)
      .then((res) => res.json())
      .then((data) => dispatch(setResults(data.data)))
      .catch((err) => console.error('Errore ricerca:', err));
  };

  const goHome = () => {
    dispatch(setQuery(''));
    dispatch(setResults([]));
  };

  const handleCreatePlaylist = () => {
    const name = window.prompt('Nome della nuova playlist:');
    if (name && name.trim() !== '') {
      dispatch(createPlaylist(name.trim()));
    }
  };

  return (
    <aside className="sidebar">
      <h2 onClick={goHome} style={{ cursor: 'pointer' }}>Spotify</h2>
      <nav>
        <p onClick={goHome} style={{ cursor: 'pointer' }}>Home</p>
        <p>Your Library</p>
      </nav>
      <input type="text" placeholder="Search" onChange={handleSearch} />

      <div className="playlists-section">
        <button onClick={handleCreatePlaylist} className="new-playlist-btn">
          + Nuova playlist
        </button>
        <ul>
          {Object.keys(playlists).map((name) => (
            <li key={name}>
              {name} ({playlists[name].length})
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;