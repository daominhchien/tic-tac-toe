const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export const calculateWinner = (squares) => {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line }
    }
  }
  return { winner: null, line: [] }
}

export const isBoardFull = (squares) => {
  return squares.every((square) => square !== null)
}

export const isDraw = (squares) => {
  const { winner } = calculateWinner(squares)
  return isBoardFull(squares) && !winner
}

export const getRowCol = (index) => {
  return {
    row: Math.floor(index / 3),
    col: index % 3,
  }
}
