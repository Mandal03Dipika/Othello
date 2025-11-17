import { useEffect, useState } from "react";
import useBoardContext from "../../Board/context/features/useBoardContext";
import ComputerCellContext from "./ComputerCellContext";

const ComputerCellContextProvider = ({ children }) => {
  const {
    board,
    currentPlayer,
    setBoard,
    setCurrentPlayer,
    over,
  } = useBoardContext();

  const [highlightedCells, setHighlightedCells] = useState([]);
  const [computerMoved, setComputerMoved] = useState(false);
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
    let possibleMoves = [],
      foundOpponent = false;
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (board[i][j].piece === currentPlayer) {
          for (let d = 0; d < directions.length; d++) {
            let x = i + directions[d][0],
              y = j + directions[d][1],
              opponent = currentPlayer === "black" ? "white" : "black";
            while (
              x >= 0 &&
              x < 8 &&
              y >= 0 &&
              y < 8 &&
              board[x][y].piece === opponent
            ) {
              x = x + directions[d][0];
              y = y + directions[d][1];
              foundOpponent = true;
              if (foundOpponent && x >= 0 && x < 8 && y >= 0 && y < 8) {
                possibleMoves.push({
                  row: x,
                  col: y,
                  piece: board[x][y].piece,
                });
              }
              foundOpponent = false;
            }
          }
        }
      }
    }
    const highlight = uniquePossible(possibleMoves);
    setHighlightedCells(highlight);
    return possibleMoves;
  };

  const uniquePossible = (values) => {
    const filteredValues = values.filter((obj) => obj.piece === null);
    const uniqueValues = Array.from(
      new Map(
        filteredValues.map((obj) => [`${obj.row},${obj.col}`, obj])
      ).values()
    );
    return uniqueValues;
  };

  const handleClick = (row, col) => {
    if (board[row][col].piece !== null) {
      return;
    }
    let possibleMoves = [],
      opponent = currentPlayer === "black" ? "white" : "black";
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
        x = x + directions[i][0];
        y = y + directions[i][1];
        foundOpponent = true;
      }
      if (
        foundOpponent &&
        x >= 0 &&
        x < 8 &&
        y >= 0 &&
        y < 8 &&
        board[x][y].piece == currentPlayer
      ) {
        possibleMoves.push({ start: { row, col }, end: { row: x, col: y } });
      }
    }
    changePiece(possibleMoves);
    setComputerMoved(true);
  };

  const changePiece = (possibleMoves) => {
    setBoard((prevBoard) => {
      const newBoard = prevBoard.map((row) =>
        row.map((cell) => ({ ...cell, flipping: false }))
      );
      possibleMoves.forEach(({ start, end }) => {
        let { row: x, col: y } = start;
        const { row: endX, col: endY } = end;
        const dx = Math.sign(endX - x);
        const dy = Math.sign(endY - y);
        newBoard[x][y].piece = currentPlayer;
        newBoard[x][y].flip = true;
        x += dx;
        y += dy;
        while (x !== endX || y !== endY) {
          newBoard[x][y].piece = currentPlayer;
          newBoard[x][y].flip = true;
          x += dx;
          y += dy;
        }
      });
      setTimeout(() => {
        setBoard((prevBoard) =>
          prevBoard.map((row) => row.map((cell) => ({ ...cell, flip: false })))
        );
      }, 500);
      return newBoard;
    });
    const opponent = currentPlayer === "black" ? "white" : "black";
    setCurrentPlayer(opponent);
    setHighlightedCells([]);
  };

  const computerMove = () => {
    const possibleMoves = validMoves();
    const randomMove =
      possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
    handleClick(randomMove.row, randomMove.col);
  };

  useEffect(() => {
    if (currentPlayer === "white" && computerMoved && !over) {
      const timer = setTimeout(() => {
        computerMove();
        setComputerMoved(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, board]);

  useEffect(() => {
    if (!over) {
      validMoves();
    }
  }, [currentPlayer]);

  return (
    <ComputerCellContext.Provider value={{ highlightedCells, handleClick }}>
      {children}
    </ComputerCellContext.Provider>
  );
};

export default ComputerCellContextProvider;
