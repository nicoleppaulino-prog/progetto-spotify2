import Sidebar from './components/Sidebar';
import Home from './components/Home';
import Player from './components/Player';
import './App.css';

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <Home />
      <Player />
    </div>
  );
}

export default App;