"use client"

export default function GameControls({ isAscending, onToggleSort, onReset }) {
  return (
    <div className="game-controls">
      <button onClick={onToggleSort} className="btn-sort">
        {isAscending ? "↑ Tăng dần" : "↓ Giảm dần"}
      </button>
      <button onClick={onReset} className="btn-reset">
        Chơi lại
      </button>
    </div>
  )
}
