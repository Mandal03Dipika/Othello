import Board from "../../components/Board/Board";
import BoardContextProvider from "../../components/Board/context/BoardContextProvider";

function Game() {
  return (
    <>
      <BoardContextProvider>
        <div className="flex flex-col justify-center items-center min-h-screen bg-gray-900 p-4">
          <div className="w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
            <Board />
          </div>
        </div>
      </BoardContextProvider>
    </>
  );
}

export default Game;
