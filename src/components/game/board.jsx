import Square from "./square"

export default function Board({ squares, onSquareClick, winningLine }) {
  return (
    <div className="game-board">
      {Array.from({ length: 3 }).map((_, row) => (
        <div key={row} className="board-row">
          {Array.from({ length: 3 }).map((_, col) => {
            const index = row * 3 + col
            const isWinningSquare = winningLine.includes(index)
            return (
              <Square
                key={index}
                value={squares[index]}
                onSquareClick={() => onSquareClick(index)}
                isWinning={isWinningSquare}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
