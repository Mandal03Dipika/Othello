import useBoardOnlineContext from "../BoardOnline/context/features/useBoardOnlineContext";
import Piece from "../Piece/Piece";
import useCellOnlineContext from "./context/features/useCellOnlineContext";

function CellOnline({ row, col }) {
  const { board, currentPlayer, playingAs } = useBoardOnlineContext();
  const { highlightedCells, clickOnCell, validMoves } = useCellOnlineContext();
  const isHighlighted =
    highlightedCells.some(
      (highlight) =>
        highlight.row === board[row][col].row &&
        highlight.col === board[row][col].col
    ) && board[row][col].piece == null;
  const cursor = board[row][col].piece
    ? "cursor-not-allowed"
    : "cursor-pointer hover:bg-green-500 transition-colors duration-200 ";
  const moves = isHighlighted
    ? "w-12 h-12 rounded-full bg-gray-500 opacity-50"
    : "";

  return (
    <>
      <div
        className={`w-14 h-14 flex justify-center items-center bg-green-600 rounded-md ${cursor}`}
        onClick={() => {
          if (currentPlayer === playingAs && validMoves(row, col)) {
            clickOnCell(row, col);
          }
        }}
      >
        <Piece cell={board[row][col]} design={moves} />
      </div>
    </>
  );
}

export default CellOnline;
