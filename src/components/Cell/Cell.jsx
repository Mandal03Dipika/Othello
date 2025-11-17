import useLandingContext from "../../pages/Landing/context/features/useLandingContext";
import useBoardContext from "../Board/context/features/useBoardContext";
import Piece from "../Piece/Piece";
import useComputerCellContext from "./computerContext/features/useComputerCellContext";
import useCellContext from "./context/features/useCellContext";

function Cell({ row, col }) {
  const { board } = useBoardContext();
  const { ai } = useLandingContext();
  const computerContext = useComputerCellContext();
  const playerContext = useCellContext();
  const { highlightedCells, handleClick } = ai
    ? computerContext
    : playerContext;
  const isHighlighted =
    highlightedCells.some(
      (highlight) =>
        highlight.row === board[row][col].row &&
        highlight.col === board[row][col].col
    ) && board[row][col].piece == null;
  const cursor = board[row][col].piece
    ? "cursor-not-allowed"
    : "cursor-pointer hover:bg-green-500 transition-colors duration-200 ";
  const colors = isHighlighted ? "bg-green-500" : "bg-green-600";
  const moves = isHighlighted
    ? "w-[6vw] h-[6vw] sm:w-[5vw] sm:h-[5vw] md:w-[4.5vw] md:h-[4.5vw] lg:w-[4vw] lg:h-[4vw] max-w-10 max-h-10 min-w-6 min-h-6 aspect-square rounded-full bg-emerald-800 opacity-50 transition-all duration-200"
    : "";

  return (
    <>
      <div
        className={`w-8 h-8 sm:w-[8vw] sm:h-[8vw] md:w-[7vw] md:h-[7vw] lg:w-[6vw] lg:h-[6vw] max-w-14 max-h-14 min-w-8 min-h-8 flex justify-center items-center rounded-md ${cursor} ${colors} transition-all duration-200 m-[2px]`}
        onClick={() => handleClick(row, col)}
      >
        <Piece cell={board[row][col]} design={moves} />
      </div>
    </>
  );
}

export default Cell;
