import BoardOnline from "../../components/BoardOnline/BoardOnline";
import BoardOnlineContextProvider from "../../components/BoardOnline/context/BoardOnlineContextProvider";

function GameOnline() {
  return (
    <>
      <BoardOnlineContextProvider>
        <div className="flex flex-col justify-center items-center h-screen bg-gray-900">
          <BoardOnline />
        </div>
      </BoardOnlineContextProvider>
    </>
  );
}

export default GameOnline;
