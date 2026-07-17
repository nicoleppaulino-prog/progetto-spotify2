import { createSlice } from '@reduxjs/toolkit';

const playlistSlice = createSlice({
  name: 'playlist',
  initialState: {
    playlists: {}, // es: { "Preferite": [track1, track2] }
  },
  reducers: {
    createPlaylist: (state, action) => {
      const name = action.payload;
      if (!state.playlists[name]) {
        state.playlists[name] = [];
      }
    },
    addToPlaylist: (state, action) => {
      const { playlistName, track } = action.payload;
      const alreadyIn = state.playlists[playlistName].some((t) => t.id === track.id);
      if (!alreadyIn) {
        state.playlists[playlistName].push(track);
      }
    },
  },
});

export const { createPlaylist, addToPlaylist } = playlistSlice.actions;
export default playlistSlice.reducer;