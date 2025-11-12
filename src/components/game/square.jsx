"use client"

export default function Square({ value, onSquareClick, isWinning }) {
  return (
    <button onClick={onSquareClick} className={isWinning ? "square square-winning" : "square"}>
      {value}
    </button>
  )
}
