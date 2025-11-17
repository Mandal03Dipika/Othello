import Cell from "../Cell/Cell";
import Model from "../Model/Model";
import useBoardContext from "./context/features/useBoardContext";

function Board() {
  const {
    board,
    black,
    white,
    currentPlayer,
    over,
    ContextProvider,
  } = useBoardContext();

  return (
    <>
      <div className="flex flex-col items-center w-full p-4">
        <div className="flex justify-center w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl">
          <div className="flex justify-between w-full p-3 bg-gray-800 text-white rounded-lg shadow-md mb-4 text-base sm:text-lg font-semibold">
            <span>⚫ X {black}</span>
            <span>⚪ X {white}</span>
          </div>
        </div>
        <div className="grid grid-cols-8 bg-green-800 p-2 rounded-lg shadow-lg">
          {board.map((row, rowIndex) => (
            <div key={rowIndex} className="flex gap-1 flex-col justify-center">
              {row.map((col, colIndex) => (
                <ContextProvider key={`${rowIndex}-${colIndex}`}>
                  <Cell key={colIndex} row={colIndex} col={rowIndex} />
                </ContextProvider>
              ))}
            </div>
          ))}
        </div>
        <div className="flex justify-center w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl">
          <div className="flex justify-center w-full p-3 bg-gray-800 text-white rounded-lg shadow-md mt-4 text-base sm:text-lg font-semibold">
            <span>
              Current Turn: {currentPlayer === "black" ? "Black" : "White"}{" "}
              Piece
            </span>
          </div>
        </div>
        {over && <Model />}
      </div>
    </>
  );
}

export default Board;
