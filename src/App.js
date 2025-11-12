import "./App.css"
import { TicTacToe } from "./components/game/tic-tac-toe"

function App() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <TicTacToe />
    </div>
  )
}

export default App
