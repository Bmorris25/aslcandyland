import { useState } from 'react';
import PlayerPiece from './PlayerPiece';
import positions from '../data/boardPositions';
import '../data/cards.js';
import deck from '../data/cards.js';

function GameBoard({ players }) {
    const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];
    const specialSpaces = {
      4: 'candy',
      21: 'ice-cream',
      38: 'cake',
      53: 'cookie'
    };
    const space = Array.from({ length: 72 }, (_, index) => ({
        id: index + 1,
        color: colors[index % 6],
        special: specialSpaces[index + 1] || null

    }));
    const playerColors = ['#ec4899', '#06b6d4', '#eab308', '#8b5cf6'];
    
  const [playerPositions, setPlayerPositions] = useState(Array(players.length).fill(0));
  const [currentPlayer, setCurrentPlayer] = useState(0);

  const [remainingCards, setRemainingCards] = useState([...deck]);
  const [currentCard, setCurrentCard] = useState(null);
  const drawCard = () => {
    if (remainingCards.length > 0) {
      const newCard = remainingCards[0];
      setCurrentCard(newCard);
      setRemainingCards(remainingCards.slice(1));
    }
  };

  return (
    <div>
      
      <h1>ASL Candyland</h1>
      <p>Players: {players.join(', ')}</p>
      <p>Current Turn: {players[currentPlayer]}'s turn!</p>
      <div className="rotate-message">
        <p>📱 Please rotate your phone to landscape mode to play!</p>
      </div>
      <div className="board-container">
        <img id="gameBoard-img" src="/aslcandyland/candyland-board.png" alt="Game Board" />
        <div className="spaces">
          {space.map(s => (
            <div
              key={s.id}
              className={`space ${s.color} ${s.special ? s.special : ''}`}
              style={positions[s.id - 1]}
            >
              {s.special ? (
                <img src={`/aslcandyland/${s.special}.png`} alt={s.special.charAt(0).toUpperCase() + s.special.slice(1)} />
              ) : null}
            </div>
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
          <button disabled={playerPositions[currentPlayer] >= positions.length - 1} 
          onClick={() => {
          setPlayerPositions(positions =>
            positions.map((position, index) =>
              index === currentPlayer ? position + 1 : position
            )
          );

            setCurrentPlayer((currentPlayer + 1) % players.length);
          }}>
            Next Space
          </button>
          <button onClick={drawCard}>
            Draw Card
          </button>
          {currentCard ? (
            <img
              className="asl-card"
              src={currentCard.gif}
              alt="ASL card"
            />
          ) : null}
          
        </div>
        
      </div>
    </div>
  );
}

export default GameBoard;