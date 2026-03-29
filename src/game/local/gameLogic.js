const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const getWinner = (board) => {
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }
  return null
}

export const validateMove = (state, move) => {
  if (state.status !== "ongoing") return { valid: false, reason: "ended" }
  if (move < 0 || move > 8) return { valid: false, reason: "bounds" }
  if (state.board[move]) return { valid: false, reason: "occupied" }
  return { valid: true }
}

export const applyMove = (state, move) => {
  const board = [...state.board]
  board[move] = state.current
  const winner = getWinner(board)
  const moves = state.moves + 1
  const status = winner ? "win" : moves >= 9 ? "draw" : "ongoing"
  return {
    ...state,
    board,
    current: state.current === "X" ? "O" : "X",
    status,
    winner,
    moves,
  }
}

export const checkResult = (state) => state.status
