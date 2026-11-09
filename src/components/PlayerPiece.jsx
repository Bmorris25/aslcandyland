function PlayerPiece({ name, color, position }) {
    return <div className="player-piece" style={{ backgroundColor: color, position: 'absolute', left: position.left, top: position.top }}>
        <p className="player-name">{name}</p>
    </div>;
}

export default PlayerPiece;