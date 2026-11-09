import { useState } from 'react';
import PlayerPiece from './PlayerPiece';
import positions from '../data/boardPositions';

function GameBoard({ players }) {
    const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];
    const space = Array.from({ length: 72 }, (_, index) => ({
        id: index + 1,
        color: colors[index % 6]
    }));
    const playerColors = ['#ec4899', '#06b6d4', '#eab308', '#8b5cf6'];
    
  const [playerPositions, setPlayerPositions] = useState(Array(players.length).fill(0));

  return (
    <div>
      <h1>ASL Candyland</h1>
      <p>Players: {players.join(', ')}</p>
      <div className="rotate-message">
        <p>📱 Please rotate your phone to landscape mode to play!</p>
      </div>
      <div className="board-container">
        <img id="gameBoard-img" src="/aslcandyland/candyland-board.png" alt="Game Board" />
        <div className="spaces">
          {space.map((s) => (
            <div 
            key={s.id} 
            className={`space ${s.color}`}
            style={positions[s.id - 1]}></div>
          ))}
          <div className="players">
            {players.map((player, index) => (
              <PlayerPiece 
              key={player} 
              name={player}
              color={playerColors[index]}
              position={positions[playerPositions[index]]}
               />
            ))}
          </div>
          <button disabled={playerPositions.every(position => position >= positions.length - 1)} onClick={() => setPlayerPositions(positions => positions.map(position => position + 1))}>
            Next Space
          </button>
        </div>
        
      </div>
    </div>
  );
}

export default GameBoard;