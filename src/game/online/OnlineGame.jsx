import React from "react";
import GameShell from "../GameShell.jsx";

const OnlineGame = ({
  board,
  status,
  players,
  result,
  onCellClick,
  currentTurn,
  myId,
}) => {
  const isMyTurn = status === "live" && currentTurn === myId;
  return (
    <GameShell status={status} players={players}>
      <div className="grid grid-cols-3 gap-3">
        {board.map((cell, index) => {
          const clickable = isMyTurn && !cell;
          return (
            <div
              key={index}
              onClick={() => { clickable && onCellClick?.(index) }}
              className={`flex h-20 w-20 items-center justify-center rounded-2xl border text-2xl font-semibold transition-colors ${
                clickable
                  ? "cursor-pointer border-neon/60 bg-slate/60 text-neon hover:bg-neon/20"
                  : "border-slate bg-slate/60 text-neon"
              }`}
            >
              {cell || ""}
            </div>
          );
        })}
      </div>
      {status === "live" && (
        <div className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-haze">
          {isMyTurn ? "Your turn" : "Opponent's turn"}
        </div>
      )}
      {result ? (
        <div className="mt-6 rounded-2xl border border-neon/40 bg-ink/70 px-4 py-3 text-center text-sm text-neon">
          {result}
        </div>
      ) : null}
    </GameShell>
  );
};

export default OnlineGame;
