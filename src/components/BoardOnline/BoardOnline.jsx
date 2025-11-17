import CellOnline from "../CellOnline/CellOnline";
import CellOnlineContextProvider from "../CellOnline/context/CellOnlineContextProvider";
import Model from "../Model/Model";
import useBoardOnlineContext from "./context/features/useBoardOnlineContext";

function BoardOnline() {
  const {
    black,
    white,
    board,
    currentPlayer,
    playerName,
    opponentName,
    playingAs,
    over,
  } = useBoardOnlineContext();
  return (
    <>
      <div className="flex justify-between w-80">
        <div
          className={`flex justify-between p-3 rounded-lg shadow-md mb-4 text-lg font-semibold ${
            currentPlayer === playingAs
              ? "bg-white text-gray-800"
              : "bg-gray-800 text-white"
          }`}
        >
          <span>{playerName}</span>
        </div>
        <div
          className={`flex justify-between p-3 rounded-lg shadow-md mb-4 text-lg font-semibold ${
            currentPlayer !== playingAs
              ? "bg-white text-gray-800"
              : "bg-gray-800 text-white"
          }`}
        >
          <span>{opponentName}</span>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="flex justify-between w-80 p-3 bg-gray-800 text-white rounded-lg shadow-md mb-4 text-lg font-semibold">
          <span>⚫ X {black}</span>
          <span>⚪ X {white}</span>
        </div>
      </div>
      <div className="grid grid-cols-8 gap-1 bg-green-800 p-2 rounded-lg shadow-lg">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1 flex-col justify-center">
            {row.map((col, colIndex) => {
              return (
                <CellOnlineContextProvider key={colIndex + 1}>
                  <CellOnline key={colIndex} row={colIndex} col={rowIndex} />
                </CellOnlineContextProvider>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <div
          className={`flex justify-center w-80 p-3 text-white rounded-lg shadow-md mt-4 text-lg font-semibold bg-gray-800`}
        >
          <span>
            Current Turn: {currentPlayer === "black" ? "Black" : "White"} Piece
          </span>
        </div>
      </div>
      {over && <Model />}
    </>
  );
}

export default BoardOnline;
