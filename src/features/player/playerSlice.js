import { createSlice } from '@reduxjs/toolkit';

const playerSlice = createSlice({
  name: 'player',
  initialState: {
    currentTrack: null,
    likedSongs: [],
    queue: [],
    currentIndex: -1,
    isPlaying: false,
  },
  reducers: {
    setCurrentTrack: (state, action) => {
      state.currentTrack = action.payload.track;
      state.queue = action.payload.queue;
      state.currentIndex = action.payload.queue.findIndex((t) => t.id === action.payload.track.id);
      state.isPlaying = true;
    },
    togglePlay: (state) => {
      if (state.currentTrack) {
        state.isPlaying = !state.isPlaying;
      }
    },
    playNext: (state) => {
      if (state.queue.length === 0) return;
      const nextIndex = (state.currentIndex + 1) % state.queue.length;
      state.currentIndex = nextIndex;
      state.currentTrack = state.queue[nextIndex];
      state.isPlaying = true;
    },
    playPrevious: (state) => {
      if (state.queue.length === 0) return;
      const prevIndex = (state.currentIndex - 1 + state.queue.length) % state.queue.length;
      state.currentIndex = prevIndex;
      state.currentTrack = state.queue[prevIndex];
      state.isPlaying = true;
    },
    toggleLike: (state, action) => {
      const songId = action.payload;
      if (state.likedSongs.includes(songId)) {
        state.likedSongs = state.likedSongs.filter((id) => id !== songId);
      } else {
        state.likedSongs.push(songId);
      }
    },
  },
});

export const { setCurrentTrack, togglePlay, playNext, playPrevious, toggleLike } = playerSlice.actions;
export default playerSlice.reducer;