import { useEffect, useState } from "react";
import BoardOnlineContext from "./BoardOnlineContext";
import Swal from "sweetalert2";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";

const BoardOnlineContextProvider = ({ children }) => {
  const initialBoard = Array.from({ length: 8 }, (_, row) =>
    Array.from({ length: 8 }, (_, col) => {
      let piece = null;
      if ((row === 3 && col === 3) || (row === 4 && col === 4)) {
        piece = "white";
      }
      if ((row === 3 && col === 4) || (row === 4 && col === 3)) {
        piece = "black";
      }
      return { row, col, piece, flip: false };
    })
  );

  const [board, setBoard] = useState(initialBoard);
  const [black, setBlack] = useState(0);
  const [white, setWhite] = useState(0);
  const [over, setOver] = useState(false);
  const [currentPlayer, setCurrentPlayer] = useState("black");
  const [playOnline, setPlayOnline] = useState(false);
  const [socket, setSocket] = useState(null);
  const [playerName, setPlayerName] = useState("");
  const [opponentName, setOpponentName] = useState(null);
  const [playingAs, setPlayingAs] = useState(null);
  const navigate = useNavigate();

  const takePlayerName = async () => {
    const result = await Swal.fire({
      title: "Enter your name",
      input: "text",
      showCancelButton: true,
      inputValidator: (value) => {
        if (!value) {
          return "You need to write something!";
        }
      },
    });
    return result;
  };

  useEffect(() => {
    if (socket) {
      socket.on("OpponentNotFound", () => {
        setOpponentName(false);
      });

      socket.on("OpponentFound", (data) => {
        setPlayingAs(data.playingAs);
        setOpponentName(data.opponentName);
      });

      socket.on("OpponentLeftMatch", () => {
        setOver(true);
      });

      socket.on("playerMoveFromServer", (data) => {
        setBoard((prevBoard) => {
          const newState = prevBoard.map((row) =>
            row.map((cell) => ({ ...cell }))
          );
          newState[data.state.row][data.state.col].piece = data.state.sign;
          flipPieces(newState, data.state.row, data.state.col, data.state.sign);
          return newState;
        });
        setCurrentPlayer(data.state.sign === "black" ? "white" : "black");
      });
    }
  }, [socket]);

  const flipPieces = (newBoard, row, col, sign) => {
    const opponent = sign === "black" ? "white" : "black";
    const directions = [
      [0, -1],
      [0, 1],
      [-1, 0],
      [1, 0],
      [-1, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
    ];
    for (const [dx, dy] of directions) {
      let x = row + dx;
      let y = col + dy;
      let piecesToFlip = [];
      while (
        x >= 0 &&
        x < 8 &&
        y >= 0 &&
        y < 8 &&
        newBoard[x][y].piece === opponent
      ) {
        piecesToFlip.push({ x, y });
        x += dx;
        y += dy;
      }
      if (x >= 0 && x < 8 && y >= 0 && y < 8 && newBoard[x][y].piece === sign) {
        for (const piece of piecesToFlip) {
          newBoard[piece.x][piece.y].piece = sign;
        }
      }
    }
  };

  const playOnlineClick = async () => {
    const result = await takePlayerName();
    if (!result.isConfirmed) {
      return;
    }
    const username = result.value;
    setPlayerName(username);
    const newSocket = io("https://reversi-api.wishalpha.com", {
      autoConnect: true,
    });
    newSocket.emit("request_to_play", { playerName: username });
    setSocket(newSocket);
    setPlayOnline(true);
  };

  const countPiece = () => {
    let b = 0,
      w = 0;
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (board[i][j].piece === "black") b++;
        else if (board[i][j].piece === "white") w++;
      }
    }
    setBlack(b);
    setWhite(w);
  };

  const countCell = () => {
    let x = 0;
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (board[i][j].piece !== null) x++;
      }
    }
    if (x === 64) setOver(true);
  };

  const restart = () => {
    return navigate("/");
  };

  useEffect(() => {
    countPiece();
    countCell();
  }, [board]);

  if (!playOnline) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
        <button
          onClick={playOnlineClick}
          className="mt-6 px-6 py-3 bg-gray-800 hover:bg-gray-600 text-white font-semibold text-lg rounded-lg shadow-lg transition duration-300 ease-in-out"
        >
          Play Online
        </button>
      </div>
    );
  }

  if (playOnline && !opponentName) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
        <div className="mt-6 p-4 bg-gray-800 text-white text-lg font-semibold rounded-lg shadow-md">
          <p>Waiting for opponent...</p>
        </div>
      </div>
    );
  }

  return (
    <BoardOnlineContext.Provider
      value={{
        board,
        setBoard,
        black,
        setBlack,
        white,
        setWhite,
        over,
        setOver,
        currentPlayer,
        playingAs,
        setCurrentPlayer,
        playerName,
        opponentName,
        socket,
        restart,
      }}
    >
      {children}
    </BoardOnlineContext.Provider>
  );
};

export default BoardOnlineContextProvider;
