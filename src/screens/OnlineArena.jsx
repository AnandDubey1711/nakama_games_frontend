import React, { useEffect, useRef, useState } from "react";
import useNakama from "../hooks/useNakama.js";
import { OP } from "../constants/opCodes.js";
import { createMatchHandler } from "../game/online/matchHandler.js";
import ConnectionGuard from "../game/ConnectionGuard.jsx";
import nakamaClient from "../game/online/nakamaClient.js";

const OnlineArena = ({ onResult, onForfeit }) => {
  const { subscribe, send } = useNakama();
  const [board, setBoard] = useState(Array(9).fill(null));
  const [players, setPlayers] = useState([]);
  const [status, setStatus] = useState("waiting");
  const [currentTurn, setCurrentTurn] = useState(null);
  const [result, setResult] = useState(null);
  const [matchId, setMatchId] = useState(null);
  const finalizedRef = useRef(false);
  // Use Nakama's server-assigned user_id, NOT the localStorage UUID
  const myId = nakamaClient.getUserId();

  useEffect(() => {
    const handler = createMatchHandler({
      setBoard,
      setPlayers,
      setStatus,
      setResult,
      setMatchId,
      setCurrentTurn,
      myId,
    });
    const unsubState = subscribe(OP.STATE, handler);
    const unsubStart = subscribe(OP.MATCH_START, handler);
    const unsubEnd = subscribe(OP.MATCH_END, handler);
    const unsubError = subscribe(OP.ERROR, handler);
    return () => {
      unsubState();
      unsubStart();
      unsubEnd();
      unsubError();
    };
  }, []);

  useEffect(() => {
    if (status !== "ended" || finalizedRef.current) return;
    finalizedRef.current = true;
    const label = typeof result === "string" ? result : "Match ended";
    onResult(label);
  }, [status, result, onResult]);

  const handleCellClick = (index) => {
    send(OP.MOVE, { index });
  };

  return (
    <ConnectionGuard
      board={board}
      status={status}
      players={players}
      result={result || matchId}
      currentTurn={currentTurn}
      myId={myId}
      onCellClick={handleCellClick}
      onForfeit={onForfeit}
      onReconnect={() => {}}
    />
  );
};

export default OnlineArena;
