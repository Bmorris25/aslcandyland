
import positions from '../data/boardPositions';

function GameBoard({ players }) {
    const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];
    const space = Array.from({ length: 72 }, (_, index) => ({
        id: index + 1,
        color: colors[index % 6]
    }));
    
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
        </div>
      </div>
    </div>
  );
}

export default GameBoard;