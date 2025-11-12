export default function GameStatus({ winner, isDraw, currentPlayer, moveCount }) {
  return (
    <div className="game-status">
      {winner ? (
        <p className="status-text" style={{ color: "#10b981" }}>
          Người chơi {winner} đã thắng!
        </p>
      ) : isDraw ? (
        <p className="status-text" style={{ color: "#2563eb" }}>
          Kết quả hòa - Không có người thắng!
        </p>
      ) : (
        <p className="status-text">Bạn đang ở nước #{moveCount}</p>
      )}
    </div>
  )
}
