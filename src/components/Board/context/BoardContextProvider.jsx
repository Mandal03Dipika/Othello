import { useEffect, useState } from "react";
import BoardContext from "./BoardContext";
import { useNavigate } from "react-router-dom";
import ComputerCellContextProvider from "../../Cell/computerContext/ComputerCellContextProvider";
import CellContextProvider from "../../Cell/context/CellContextProvider";
import useLandingContext from "../../../pages/Landing/context/features/useLandingContext";

const BoardContextProvider = ({ children }) => {
  const initialBoard = Array.from({ length: 8 }, (_, row) =>
    Array.from({ length: 8 }, (_, col) => {
      let piece = null,
        flip = false;
      if ((row === 3 && col === 3) || (row === 4 && col === 4)) {
        piece = "white";
      }
      if ((row === 3 && col === 4) || (row === 4 && col === 3)) {
        piece = "black";
      }
      return { row, col, piece, flip };
    })
  );

  const [board, setBoard] = useState(initialBoard);
  const [black, setBlack] = useState(0);
  const [white, setWhite] = useState(0);
  const [over, setOver] = useState(false);
  const [currentPlayer, setCurrentPlayer] = useState("black");
  const navigate = useNavigate();
  const { ai } = useLandingContext();
  const ContextProvider = ai
    ? ComputerCellContextProvider
    : CellContextProvider;

  const countPiece = () => {
    let b = 0,
      w = 0;
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (board[i][j].piece == "black") {
          b++;
        } else if (board[i][j].piece == "white") {
          w++;
        }
      }
    }
    setBlack(b);
    setWhite(w);
  };

  const countCell = () => {
    let x = 0;
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (board[i][j].piece !== null) {
          x++;
        }
      }
    }
    if (x == 64) {
      setOver(true);
    }
  };

  const restart = () => {
    return navigate("/");
  };

  useEffect(() => {
    countPiece();
    countCell();
  }, [board]);

  return (
    <BoardContext.Provider
      value={{
        board,
        black,
        white,
        currentPlayer,
        setBoard,
        setCurrentPlayer,
        over,
        setOver,
        restart,
        ContextProvider,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

export default BoardContextProvider;
