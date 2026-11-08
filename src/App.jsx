import React from 'react';
import PlayerSetup from './components/PlayerSetup';
import GameBoard from './components/GameBoard';

function App() {
  const [gameStarted, setGameStarted] = React.useState(false);
  const [players, setPlayers] = React.useState([]);
  return gameStarted ? <GameBoard players={players} /> : <PlayerSetup onStartGame={(playerNames) => { setPlayers(playerNames); setGameStarted(true); }} />;

}

export default App;