import { configureStore } from '@reduxjs/toolkit';
import playerReducer from '../features/player/playerSlice';
import searchReducer from '../features/search/searchSlice';
import playlistReducer from '../features/playlist/playlistSlice';

export const store = configureStore({
  reducer: {
    player: playerReducer,
    search: searchReducer,
    playlist: playlistReducer,
  },
});