import React, { useState, useEffect } from "react";
import Landing from "./screens/Landing.jsx";
import NameEntry from "./screens/NameEntry.jsx";
import ModeSelect from "./screens/ModeSelect.jsx";
import RoomLobby from "./screens/RoomLobby.jsx";
import Scoreboard from "./screens/Scoreboard.jsx";
import ResultScreen from "./screens/ResultScreen.jsx";
import MatchmakingScreen from "./screens/MatchmakingScreen.jsx";
import OnlineArena from "./screens/OnlineArena.jsx";
import LocalGame from "./game/local/LocalGame.jsx";
import { initSession } from "./store/session.js";
import {
  createRoom,
  joinRoom,
  startMatch,
  getRoomInfo,
} from "./game/online/roomManager.js";

const App = () => {
  const [screen, setScreen] = useState("landing");
  const [roomCode, setRoomCode] = useState("");
  const [status, setStatus] = useState("");
  const [resultLabel, setResultLabel] = useState("");

  useEffect(() => {
    if (screen !== "lobby" || !roomCode) return;

    const interval = setInterval(async () => {
      const info = await getRoomInfo(roomCode);
      if (info?.error) {
        if (status !== "Starting match") {
          setStatus("Both players joined! Ready to play.");
        }
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [screen, roomCode, status]);

  const handleNameSubmit = (name) => {
    initSession(name);
    setScreen("mode");
  };

  const handleLocalComplete = ({ result }) => {
    const label = result;
    setResultLabel(label);
    setScreen("result");
  };

  const handleCreateRoom = async () => {
    const code = await createRoom();
    setStatus(code ? "Room ready" : "Unable to create room");
    return code;
  };

  const handleJoinRoom = async (code) => {
    const joined = await joinRoom(code);
    setStatus(joined ? "Connected to room" : "Unable to join");
    return joined;
  };

  const handleStartMatch = async () => {
    if (!roomCode) return;
    setStatus("Starting match");
    const result = await startMatch(roomCode);
    if (result && result.error) {
      if (result.error === "room_not_ready") {
        setStatus("Waiting for another player to join...");
      } else {
        setStatus("Error starting match.");
      }
      return;
    }
    setScreen("online");
  };

  return (
    <div className="min-h-screen bg-ink text-snow">
      {screen === "landing" && (
        <Landing
          onPlay={() => setScreen("name")}
          onScoreboard={() => setScreen("scoreboard")}
        />
      )}
      {screen === "name" && <NameEntry onSubmit={handleNameSubmit} />}
      {screen === "mode" && (
        <ModeSelect
          onLocal={() => setScreen("local")}
          onOnline={() => setScreen("lobby")}
        />
      )}
      {screen === "local" && <LocalGame onComplete={handleLocalComplete} />}
      {screen === "scoreboard" && (
        <Scoreboard onBack={() => setScreen("landing")} />
      )}
      {screen === "result" && (
        <ResultScreen
          result={resultLabel}
          onScoreboard={() => setScreen("scoreboard")}
          onHome={() => setScreen("landing")}
        />
      )}
      {screen === "lobby" && (
        <RoomLobby
          roomCode={roomCode}
          setRoomCode={setRoomCode}
          onCreate={handleCreateRoom}
          onJoin={handleJoinRoom}
          onStart={handleStartMatch}
          onAuto={() => setScreen("matchmaking")}
          status={status}
        />
      )}
      {screen === "matchmaking" && (
        <MatchmakingScreen
          onCancel={() => setScreen("lobby")}
          onReady={() => setScreen("online")}
        />
      )}
      {screen === "online" && (
        <div className="flex min-h-screen items-center justify-center px-6">
          <OnlineArena
            onResult={(label) => {
              setResultLabel(label);
              setScreen("result");
            }}
            onForfeit={() => {
              setResultLabel("Forfeit");
              setScreen("result");
            }}
          />
        </div>
      )}
    </div>
  );
};

export default App;
