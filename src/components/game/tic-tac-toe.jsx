"use client"

import { useState } from "react"
import { calculateWinner, getRowCol, isDraw } from "../../utils/game-logic"
import Board from "./board"
import GameControls from "./game-controls"
import GameStatus from "./game-status"
import MoveHistory from "./move-history"

function TicTacToe() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [history, setHistory] = useState([])
  const [isAscending, setIsAscending] = useState(true)

  const { winner, line } = calculateWinner(squares)
  const isDra = isDraw(squares)

  const handleClick = (index) => {
    if (squares[index] || winner) return

    const newSquares = [...squares]
    newSquares[index] = isXNext ? "X" : "O"
    setSquares(newSquares)

    const { row, col } = getRowCol(index)
    setHistory([...history, { square: index, player: isXNext ? "X" : "O", row, col }])
    setIsXNext(!isXNext)
  }

  const resetGame = () => {
    setSquares(Array(9).fill(null))
    setIsXNext(true)
    setHistory([])
  }

  return (
    <div className="layout-main">
      <h1 className="game-title">Cờ Carô Tic Tac Toe</h1>

      <div className="game-status">
        <GameStatus winner={winner} isDraw={isDra} currentPlayer={isXNext ? "X" : "O"} moveCount={history.length + 1} />
      </div>

      <div className="layout-game">
        <div className="game-board">
          <Board squares={squares} onSquareClick={handleClick} winningLine={winner ? line : []} />
        </div>

        <div className="layout-sidebar">
          <GameControls
            isAscending={isAscending}
            onToggleSort={() => setIsAscending(!isAscending)}
            onReset={resetGame}
          />

          <MoveHistory moves={history} isAscending={isAscending} />
        </div>
      </div>
    </div>
  )
}

export default TicTacToe
export { TicTacToe }
