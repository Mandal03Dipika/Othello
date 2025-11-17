import { useEffect, useState } from "react";
import CellOnlineContext from "./CellOnlineContext";
import useBoardOnlineContext from "../../BoardOnline/context/features/useBoardOnlineContext";

const CellOnlineContextProvider = ({ children }) => {
  const {
    board,
    currentPlayer,
    setBoard,
    setCurrentPlayer,
    over,
    playingAs,
    socket,
  } = useBoardOnlineContext();

  const [highlightedCells, setHighlightedCells] = useState([]);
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

  const validMoves = () => {
    let possibleMoves = [];
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (board[i][j].piece === currentPlayer) {
          for (let d = 0; d < directions.length; d++) {
            let x = i + directions[d][0],
              y = j + directions[d][1],
              opponent = currentPlayer === "black" ? "white" : "black";
            let foundOpponent = false;
            while (
              x >= 0 &&
              x < 8 &&
              y >= 0 &&
              y < 8 &&
              board[x][y].piece === opponent
            ) {
              x += directions[d][0];
              y += directions[d][1];
              foundOpponent = true;
            }
            if (
              foundOpponent &&
              x >= 0 &&
              x < 8 &&
              y >= 0 &&
              y < 8 &&
              board[x][y].piece === null
            ) {
              possibleMoves.push({ row: x, col: y });
            }
          }
        }
      }
    }
    setHighlightedCells(uniquePossible(possibleMoves));
    return possibleMoves;
  };

  const uniquePossible = (values) => {
    return Array.from(new Set(values.map(JSON.stringify))).map(JSON.parse);
  };

  const handleClick = (row, col) => {
    if (board[row][col].piece !== null) return;
    let possibleMoves = [];
    const opponent = currentPlayer === "black" ? "white" : "black";
    for (let i = 0; i < directions.length; i++) {
      let x = row + directions[i][0],
        y = col + directions[i][1],
        foundOpponent = false;
      while (
        x >= 0 &&
        x < 8 &&
        y >= 0 &&
        y < 8 &&
        board[x][y].piece === opponent
      ) {
        x += directions[i][0];
        y += directions[i][1];
        foundOpponent = true;
      }
      if (
        foundOpponent &&
        x >= 0 &&
        x < 8 &&
        y >= 0 &&
        y < 8 &&
        board[x][y].piece === currentPlayer
      ) {
        possibleMoves.push({ start: { row, col }, end: { row: x, col: y } });
      }
    }
    changePiece(possibleMoves);
  };

  const changePiece = (possibleMoves) => {
    setBoard((prevBoard) => {
      const newBoard = prevBoard.map((row) => row.map((cell) => ({ ...cell })));
      possibleMoves.forEach(({ start, end }) => {
        let { row: x, col: y } = start;
        const { row: endX, col: endY } = end;
        const dx = Math.sign(endX - x);
        const dy = Math.sign(endY - y);
        newBoard[x][y].piece = currentPlayer;
        x += dx;
        y += dy;
        while (x !== endX || y !== endY) {
          newBoard[x][y].piece = currentPlayer;
          x += dx;
          y += dy;
        }
      });
      return newBoard;
    });
    setHighlightedCells([]);
  };

  const clickOnCell = (row, col) => {
    if (playingAs !== currentPlayer || over) return;
    socket.emit("playerMoveFromClient", {
      state: {
        row,
        col,
        sign: currentPlayer,
      },
    });
    handleClick(row, col);
    setCurrentPlayer(currentPlayer === "black" ? "white" : "black");
  };

  useEffect(() => {
    if (!over) {
      validMoves();
    }
  }, [currentPlayer]);

  return (
    <CellOnlineContext.Provider
      value={{ highlightedCells, clickOnCell, validMoves }}
    >
      {children}
    </CellOnlineContext.Provider>
  );
};

export default CellOnlineContextProvider;
