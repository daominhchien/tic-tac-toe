export default function MoveHistory({ moves, isAscending }) {
  const displayMoves = isAscending ? moves : [...moves].reverse()

  return (
    <div className="history-container">
      <h2 className="history-title">Lịch sử nước đi</h2>
      {displayMoves.length === 0 ? (
        <p className="history-empty">Chưa có nước đi nào</p>
      ) : (
        <ul className="history-list">
          {displayMoves.map((move, idx) => (
            <li key={idx} className="history-item">
              Nước #{move.square + 1}: Người chơi <strong>{move.player}</strong> tại{" "}
              <strong>
                ({move.row}, {move.col})
              </strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
