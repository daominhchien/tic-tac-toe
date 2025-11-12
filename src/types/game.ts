// Game state and move types
export interface Move {
  square: number
  player: string
  row: number
  col: number
}

export interface WinnerResult {
  winner: string | null
  line: number[]
}

export interface GameState {
  squares: (string | null)[]
  isXNext: boolean
  history: Move[]
  isAscending: boolean
}
